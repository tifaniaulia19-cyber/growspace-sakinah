<?php

namespace App\Http\Controllers;

use App\Models\RentalBook;
use Inertia\Inertia;

class PublicPustakaController extends Controller
{
    private const COLUMNS = ['id', 'title', 'author', 'category', 'description', 'cover', 'stock', 'price_per_week'];

    // Halaman penuh: semua buku
    public function index()
    {
        return Inertia::render('Public/PustakaSakinah', [
            'books' => RentalBook::where('is_active', true)->orderBy('title')->get(self::COLUMNS),
        ]);
    }

    // JSON ringan untuk beranda (6 buku terbaru)
    public function data()
    {
        return response()->json(
            RentalBook::where('is_active', true)->latest()->limit(6)->get(self::COLUMNS)
        );
    }
}
