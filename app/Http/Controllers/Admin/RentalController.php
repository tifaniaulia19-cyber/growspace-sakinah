<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookRental;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class RentalController extends Controller
{
    public function index(Request $request)
    {
        BookRental::expireUnpaid();

        $status = $request->query('status');
        $rentals = BookRental::with(['user:id,name,email', 'book:id,title'])
            ->when($status, fn ($q) => $q->where('status', $status))
            ->latest()
            ->limit(200)
            ->get();

        $counts = BookRental::selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');

        return Inertia::render('Admin/Penyewaan/Index', [
            'rentals' => $rentals,
            'status' => $status,
            'counts' => $counts,
        ]);
    }

    // Pembayaran sesuai: mulai masa sewa
    public function verifikasi(BookRental $rental)
    {
        if ($rental->status !== BookRental::AWAITING) {
            return back()->with('status', 'Pesanan ini tidak sedang menunggu verifikasi.');
        }
        $rental->update([
            'status' => BookRental::ACTIVE,
            'paid_at' => now(),
            'start_date' => today(),
            'due_date' => today()->addWeeks($rental->weeks),
            'admin_note' => null,
        ]);

        return back()->with('status', 'Pembayaran diverifikasi. Masa sewa dimulai.');
    }

    // Bukti tidak sesuai: peserta boleh unggah ulang
    public function tolak(Request $request, BookRental $rental)
    {
        $data = $request->validate(['note' => ['required', 'string', 'max:255']]);
        if ($rental->status !== BookRental::AWAITING) {
            return back()->with('status', 'Pesanan ini tidak sedang menunggu verifikasi.');
        }
        if ($rental->payment_proof) {
            Storage::disk('local')->delete($rental->payment_proof);
        }
        $rental->update([
            'status' => BookRental::PENDING,
            'payment_proof' => null,
            'payment_method' => null,
            'admin_note' => $data['note'],
            'expires_at' => now()->addHours((int) config('rental.hold_hours', 24)),
        ]);

        return back()->with('status', 'Bukti ditolak. Peserta bisa mengunggah ulang.');
    }

    public function kembali(BookRental $rental)
    {
        if ($rental->status !== BookRental::ACTIVE) {
            return back()->with('status', 'Hanya sewa yang sedang berjalan yang bisa ditandai kembali.');
        }
        DB::transaction(function () use ($rental) {
            $rental->update(['status' => BookRental::RETURNED, 'returned_at' => now()]);
            $rental->releaseStock();
        });

        return back()->with('status', 'Buku ditandai sudah dikembalikan.');
    }

    public function batalkan(BookRental $rental)
    {
        if (! in_array($rental->status, [BookRental::PENDING, BookRental::AWAITING], true)) {
            return back()->with('status', 'Pesanan ini tidak bisa dibatalkan.');
        }
        DB::transaction(function () use ($rental) {
            $rental->update(['status' => BookRental::CANCELLED, 'admin_note' => 'Dibatalkan oleh admin.']);
            $rental->releaseStock();
        });

        return back()->with('status', 'Pesanan dibatalkan dan stok dikembalikan.');
    }
}
