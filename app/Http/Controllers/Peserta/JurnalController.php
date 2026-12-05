<?php

namespace App\Http\Controllers\Peserta;

use App\Http\Controllers\Controller;
use App\Models\Journal;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class JurnalController extends Controller
{
    public function index()
    {
        $items = auth()->user()->journals()
            ->orderByDesc('entry_date')->orderByDesc('id')
            ->paginate(8);

        return Inertia::render('Peserta/Jurnal/Index', compact('items'));
    }

    public function create()
    {
        return Inertia::render('Peserta/Jurnal/Form', ['item' => null, 'moods' => Journal::MOODS]);
    }

    public function store(Request $request)
    {
        auth()->user()->journals()->create($this->data($request));

        return redirect()->route('peserta.jurnal.index')->with('status', 'Jurnal tersimpan.');
    }

    public function edit(Journal $jurnal)
    {
        $this->own($jurnal);

        return Inertia::render('Peserta/Jurnal/Form', ['item' => $jurnal, 'moods' => Journal::MOODS]);
    }

    public function update(Request $request, Journal $jurnal)
    {
        $this->own($jurnal);
        $jurnal->update($this->data($request));

        return redirect()->route('peserta.jurnal.index')->with('status', 'Jurnal diperbarui.');
    }

    public function destroy(Journal $jurnal)
    {
        $this->own($jurnal);
        $jurnal->delete();

        return redirect()->route('peserta.jurnal.index')->with('status', 'Jurnal dihapus.');
    }

    private function own(Journal $journal): void
    {
        abort_unless($journal->user_id === auth()->id(), 403);
    }

    private function data(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'content' => ['required', 'string', 'max:10000'],
            'mood' => ['nullable', Rule::in(array_keys(Journal::MOODS))],
            'entry_date' => ['required', 'date', 'before_or_equal:today'],
        ]);
    }
}
