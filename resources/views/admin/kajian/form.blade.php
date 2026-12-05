@extends('layouts.panel')
@section('title', $item ? 'Ubah Kajian' : 'Tambah Kajian')

@section('content')
<form method="POST" action="{{ $item ? route('admin.kajian.update', $item) : route('admin.kajian.store') }}" class="card-cream max-w-2xl space-y-4">
    @csrf
    @if ($item) @method('PUT') @endif

    <div>
        <label class="label" for="title">Judul</label>
        <input class="field" id="title" name="title" value="{{ old('title', $item?->title) }}" required>
        @error('title') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
        <div>
            <label class="label" for="speaker">Pemateri</label>
            <input class="field" id="speaker" name="speaker" value="{{ old('speaker', $item?->speaker) }}" required>
            @error('speaker') <p class="field-error">{{ $message }}</p> @enderror
        </div>
        <div>
            <label class="label" for="starts_at">Waktu mulai</label>
            <input class="field" id="starts_at" type="datetime-local" name="starts_at" value="{{ old('starts_at', $item?->starts_at?->format('Y-m-d\TH:i')) }}" required>
            @error('starts_at') <p class="field-error">{{ $message }}</p> @enderror
        </div>
    </div>
    <div>
        <label class="label" for="location">Lokasi atau tautan</label>
        <input class="field" id="location" name="location" value="{{ old('location', $item?->location) }}">
        @error('location') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div>
        <label class="label" for="description">Deskripsi</label>
        <textarea class="field" id="description" name="description" rows="4">{{ old('description', $item?->description) }}</textarea>
        @error('description') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div class="flex flex-wrap gap-6 text-sm">
        <label class="flex items-center gap-2"><input type="checkbox" class="check" name="is_online" value="1" @checked(old('is_online', $item?->is_online))> Kajian online</label>
        <label class="flex items-center gap-2"><input type="checkbox" class="check" name="is_published" value="1" @checked(old('is_published', $item?->is_published ?? true))> Tampilkan ke peserta</label>
    </div>
    <div class="flex gap-3 pt-2">
        <button class="btn-dark">Simpan</button>
        <a href="{{ route('admin.kajian.index') }}" class="btn border border-tan/50 text-espresso hover:bg-cream-dark">Batal</a>
    </div>
</form>
@endsection
