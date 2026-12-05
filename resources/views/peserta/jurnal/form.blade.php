@extends('layouts.panel')
@section('title', $item ? 'Ubah Jurnal' : 'Tulis Jurnal')

@section('content')
<form method="POST" action="{{ $item ? route('peserta.jurnal.update', $item) : route('peserta.jurnal.store') }}" class="card-cream max-w-2xl space-y-4">
    @csrf
    @if ($item) @method('PUT') @endif

    <div class="grid gap-4 sm:grid-cols-2">
        <div>
            <label class="label" for="entry_date">Tanggal</label>
            <input class="field" id="entry_date" type="date" name="entry_date" max="{{ now()->toDateString() }}" value="{{ old('entry_date', $item?->entry_date?->toDateString() ?? now()->toDateString()) }}" required>
            @error('entry_date') <p class="field-error">{{ $message }}</p> @enderror
        </div>
        <div>
            <label class="label" for="mood">Suasana hati</label>
            <select class="field" id="mood" name="mood">
                <option value="">Tidak dipilih</option>
                @foreach (\App\Models\Journal::MOODS as $key => $label)
                    <option value="{{ $key }}" @selected(old('mood', $item?->mood) === $key)>{{ $label }}</option>
                @endforeach
            </select>
            @error('mood') <p class="field-error">{{ $message }}</p> @enderror
        </div>
    </div>
    <div>
        <label class="label" for="title">Judul</label>
        <input class="field" id="title" name="title" value="{{ old('title', $item?->title) }}" required>
        @error('title') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div>
        <label class="label" for="content">Ceritakan harimu</label>
        <textarea class="field" id="content" name="content" rows="10" required placeholder="Apa yang kamu rasakan, syukuri, atau ingin perbaiki hari ini?">{{ old('content', $item?->content) }}</textarea>
        @error('content') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div class="flex gap-3 pt-2">
        <button class="btn-dark">Simpan</button>
        <a href="{{ route('peserta.jurnal.index') }}" class="btn border border-tan/50 text-espresso hover:bg-cream-dark">Batal</a>
    </div>
</form>
@endsection
