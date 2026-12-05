@extends('layouts.panel')
@section('title', $item ? 'Ubah Materi' : 'Tambah Materi')

@section('content')
<form method="POST" action="{{ $item ? route('admin.pustaka.update', $item) : route('admin.pustaka.store') }}" class="card-cream max-w-2xl space-y-4">
    @csrf
    @if ($item) @method('PUT') @endif

    <div>
        <label class="label" for="title">Judul</label>
        <input class="field" id="title" name="title" value="{{ old('title', $item?->title) }}" required>
        @error('title') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
        <div>
            <label class="label" for="author">Penulis</label>
            <input class="field" id="author" name="author" value="{{ old('author', $item?->author) }}">
            @error('author') <p class="field-error">{{ $message }}</p> @enderror
        </div>
        <div>
            <label class="label" for="category">Kategori</label>
            <select class="field" id="category" name="category" required>
                @foreach (\App\Models\LibraryItem::CATEGORIES as $c)
                    <option value="{{ $c }}" @selected(old('category', $item?->category) === $c)>{{ $c }}</option>
                @endforeach
            </select>
            @error('category') <p class="field-error">{{ $message }}</p> @enderror
        </div>
    </div>
    <div>
        <label class="label" for="summary">Ringkasan</label>
        <textarea class="field" id="summary" name="summary" rows="3" required>{{ old('summary', $item?->summary) }}</textarea>
        @error('summary') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div>
        <label class="label" for="content">Isi materi</label>
        <textarea class="field" id="content" name="content" rows="8">{{ old('content', $item?->content) }}</textarea>
        @error('content') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <div>
        <label class="label" for="url">Tautan sumber (opsional)</label>
        <input class="field" id="url" type="url" name="url" value="{{ old('url', $item?->url) }}" placeholder="https://">
        @error('url') <p class="field-error">{{ $message }}</p> @enderror
    </div>
    <label class="flex items-center gap-2 text-sm"><input type="checkbox" class="check" name="is_published" value="1" @checked(old('is_published', $item?->is_published ?? true))> Tampilkan ke peserta</label>
    <div class="flex gap-3 pt-2">
        <button class="btn-dark">Simpan</button>
        <a href="{{ route('admin.pustaka.index') }}" class="btn border border-tan/50 text-espresso hover:bg-cream-dark">Batal</a>
    </div>
</form>
@endsection
