<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LibraryItem;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class PustakaController extends Controller
{
    public function index()
    {
        $items = LibraryItem::latest()->paginate(10);

        return Inertia::render('Admin/Pustaka/Index', compact('items'));
    }

    public function create()
    {
        return Inertia::render('Admin/Pustaka/Form', ['item' => null, 'categories' => LibraryItem::CATEGORIES]);
    }

    public function store(Request $request)
    {
        LibraryItem::create($this->data($request));

        return redirect()->route('admin.pustaka.index')->with('status', 'Materi ditambahkan.');
    }

    public function edit(LibraryItem $pustaka)
    {
        return Inertia::render('Admin/Pustaka/Form', ['item' => $pustaka, 'categories' => LibraryItem::CATEGORIES]);
    }

    public function update(Request $request, LibraryItem $pustaka)
    {
        $pustaka->update($this->data($request));

        return redirect()->route('admin.pustaka.index')->with('status', 'Materi diperbarui.');
    }

    public function destroy(LibraryItem $pustaka)
    {
        $pustaka->delete();

        return redirect()->route('admin.pustaka.index')->with('status', 'Materi dihapus.');
    }

    private function data(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'author' => ['nullable', 'string', 'max:120'],
            'category' => ['required', Rule::in(LibraryItem::CATEGORIES)],
            'summary' => ['required', 'string', 'max:1000'],
            'content' => ['nullable', 'string'],
            'url' => ['nullable', 'url', 'max:300'],
        ]);

        $data['is_published'] = $request->boolean('is_published');

        return $data;
    }
}
