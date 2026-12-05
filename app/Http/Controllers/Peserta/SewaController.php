<?php

namespace App\Http\Controllers\Peserta;

use App\Http\Controllers\Controller;
use App\Models\BookRental;
use App\Models\RentalBook;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class SewaController extends Controller
{
    public function katalog(Request $request)
    {
        BookRental::expireUnpaid();

        $q = trim((string) $request->query('q', ''));
        $books = RentalBook::where('is_active', true)
            ->when($q !== '', fn ($query) => $query->where(function ($w) use ($q) {
                $w->where('title', 'like', "%{$q}%")
                  ->orWhere('author', 'like', "%{$q}%")
                  ->orWhere('category', 'like', "%{$q}%");
            }))
            ->orderBy('title')
            ->get();

        return Inertia::render('Peserta/Sewa/Index', ['books' => $books, 'q' => $q]);
    }

    public function show(RentalBook $buku)
    {
        abort_unless($buku->is_active, 404);

        return Inertia::render('Peserta/Sewa/Show', ['book' => $buku]);
    }

    public function store(Request $request, RentalBook $buku)
    {
        BookRental::expireUnpaid();

        $data = $request->validate(['weeks' => ['required', 'integer', 'min:1', 'max:4']]);
        $user = $request->user();

        $open = BookRental::where('user_id', $user->id)->whereIn('status', BookRental::OPEN)->count();
        if ($open >= 3) {
            throw ValidationException::withMessages([
                'weeks' => 'Kamu masih punya 3 sewa yang belum selesai. Selesaikan dulu sebelum menyewa lagi.',
            ]);
        }

        $rental = DB::transaction(function () use ($buku, $data, $user) {
            $b = RentalBook::whereKey($buku->id)->lockForUpdate()->firstOrFail();
            if (! $b->is_active || $b->stock < 1) {
                throw ValidationException::withMessages(['weeks' => 'Maaf, stok buku ini sedang habis.']);
            }
            $b->decrement('stock');

            $total = $b->price_per_week * $data['weeks'];
            $attrs = [
                'user_id' => $user->id,
                'rental_book_id' => $b->id,
                'weeks' => $data['weeks'],
                'total_price' => $total,
                'status' => BookRental::PENDING,
                'expires_at' => now()->addHours((int) config('rental.hold_hours', 24)),
            ];
            if ($total === 0) { // buku gratis: langsung berjalan
                $attrs['status'] = BookRental::ACTIVE;
                $attrs['paid_at'] = now();
                $attrs['start_date'] = today();
                $attrs['due_date'] = today()->addWeeks($data['weeks']);
                $attrs['expires_at'] = null;
            }

            return BookRental::create($attrs);
        });

        return redirect("/peserta/sewa/pesanan/{$rental->id}")
            ->with('status', 'Pesanan dibuat. Silakan lanjutkan pembayaran.');
    }

    public function riwayat(Request $request)
    {
        BookRental::expireUnpaid();

        $rentals = BookRental::with('book:id,title,author,cover')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return Inertia::render('Peserta/Sewa/Riwayat', ['rentals' => $rentals]);
    }

    public function pesanan(Request $request, BookRental $rental)
    {
        $this->own($request, $rental);
        BookRental::expireUnpaid();
        $rental->refresh()->load('book');

        $qris = config('rental.qris_image');

        return Inertia::render('Peserta/Sewa/Pesanan', [
            'rental' => $rental,
            'payment' => [
                'bank_name' => config('rental.bank_name'),
                'bank_account' => config('rental.bank_account'),
                'bank_holder' => config('rental.bank_holder'),
                'qris' => $qris && file_exists(public_path(ltrim($qris, '/'))) ? $qris : null,
                'hold_hours' => config('rental.hold_hours'),
            ],
        ]);
    }

    public function bayar(Request $request, BookRental $rental)
    {
        $this->own($request, $rental);
        BookRental::expireUnpaid();
        $rental->refresh();

        if ($rental->status !== BookRental::PENDING) {
            return back()->with('status', 'Pesanan ini sudah tidak bisa dibayar.');
        }

        $data = $request->validate([
            'method' => ['required', 'in:transfer,qris'],
            'proof' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:4096'],
        ]);

        if ($rental->payment_proof) {
            Storage::disk('local')->delete($rental->payment_proof);
        }
        $path = $request->file('proof')->store('payment-proofs', 'local');

        $rental->update([
            'status' => BookRental::AWAITING,
            'payment_method' => $data['method'],
            'payment_proof' => $path,
            'admin_note' => null,
        ]);

        return back()->with('status', 'Bukti pembayaran terkirim. Admin akan memverifikasinya.');
    }

    public function batal(Request $request, BookRental $rental)
    {
        $this->own($request, $rental);

        if ($rental->status !== BookRental::PENDING) {
            return back()->with('status', 'Pesanan ini tidak bisa dibatalkan.');
        }
        DB::transaction(function () use ($rental) {
            $rental->update(['status' => BookRental::CANCELLED, 'admin_note' => 'Dibatalkan oleh peserta.']);
            $rental->releaseStock();
        });

        return redirect('/peserta/sewa/riwayat')->with('status', 'Pesanan dibatalkan.');
    }

    // Bukti pembayaran: hanya pemilik pesanan dan admin
    public function bukti(Request $request, BookRental $rental)
    {
        $user = $request->user();
        abort_unless($user->role === 'admin' || $rental->user_id === $user->id, 403);
        abort_unless($rental->payment_proof && Storage::disk('local')->exists($rental->payment_proof), 404);

        return Storage::disk('local')->response($rental->payment_proof);
    }

    private function own(Request $request, BookRental $rental): void
    {
        abort_unless($rental->user_id === $request->user()->id, 403);
    }
}
