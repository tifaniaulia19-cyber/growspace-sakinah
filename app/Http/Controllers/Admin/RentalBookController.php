<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookRental;
use App\Models\RentalBook;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class RentalBookController extends Controller
{
    public function index()
    {
        $books = RentalBook::withCount([
            'rentals as open_count' => fn ($q) => $q->whereIn('status', BookRental::OPEN),
        ])->latest()->get();

        return Inertia::render('Admin/Buku/Index', ['books' => $books]);
    }

    public function create()
    {
        return Inertia::render('Admin/Buku/Form', ['book' => null]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        if ($request->hasFile('cover')) {
            $data['cover'] = $request->file('cover')->store('covers', 'public');
        }
        RentalBook::create($data);

        return redirect('/admin/buku')->with('status', 'Buku berhasil ditambahkan.');
    }

    public function edit(RentalBook $buku)
    {
        return Inertia::render('Admin/Buku/Form', ['book' => $buku]);
    }

    public function update(Request $request, RentalBook $buku)
    {
        $data = $this->validated($request);
        if ($request->hasFile('cover')) {
            if ($buku->cover) {
                Storage::disk('public')->delete($buku->cover);
            }
            $data['cover'] = $request->file('cover')->store('covers', 'public');
        } else {
            unset($data['cover']);
        }
        $buku->update($data);

        return redirect('/admin/buku')->with('status', 'Buku berhasil diperbarui.');
    }

    public function destroy(RentalBook $buku)
    {
        if ($buku->rentals()->exists()) {
            return back()->with('status', 'Buku ini punya riwayat sewa, jadi tidak dihapus. Nonaktifkan saja lewat menu ubah.');
        }
        if ($buku->cover) {
            Storage::disk('public')->delete($buku->cover);
        }
        $buku->delete();

        return redirect('/admin/buku')->with('status', 'Buku dihapus.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'author' => ['required', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:60'],
            'description' => ['nullable', 'string', 'max:2000'],
            'stock' => ['required', 'integer', 'min:0', 'max:1000'],
            'price_per_week' => ['required', 'integer', 'min:0', 'max:10000000'],
            'is_active' => ['required', 'boolean'],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);
        $data['is_active'] = (bool) $data['is_active'];

        return $data;
    }
}
