<?php

namespace App\Http\Controllers\Peserta;

use App\Http\Controllers\Controller;
use App\Models\LibraryItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PustakaController extends Controller
{
    public function index(Request $request)
    {
        $items = LibraryItem::where('is_published', true)
            ->when($request->filled('kategori'), fn ($q) => $q->where('category', $request->kategori))
            ->when($request->filled('q'), function ($q) use ($request) {
                $term = '%'.$request->q.'%';
                $q->where(fn ($w) => $w->where('title', 'like', $term)->orWhere('summary', 'like', $term));
            })
            ->latest()
            ->paginate(9)
            ->withQueryString();

        return Inertia::render('Peserta/Pustaka/Index', [
            'items' => $items,
            'categories' => LibraryItem::CATEGORIES,
            'filters' => $request->only('q', 'kategori'),
        ]);
    }

    public function show(LibraryItem $pustaka)
    {
        abort_unless($pustaka->is_published, 404);

        return Inertia::render('Peserta/Pustaka/Show', ['item' => $pustaka]);
    }
}
