@extends('layouts.panel')
@section('title', 'Pustaka Sakinah')

@section('content')
<form method="GET" class="mb-6 flex flex-wrap gap-3">
    <input class="field max-w-xs" name="q" value="{{ request('q') }}" placeholder="Cari judul atau ringkasan" aria-label="Cari">
    <select class="field max-w-[200px]" name="kategori" aria-label="Kategori">
        <option value="">Semua kategori</option>
        @foreach (\App\Models\LibraryItem::CATEGORIES as $c)
            <option value="{{ $c }}" @selected(request('kategori') === $c)>{{ $c }}</option>
        @endforeach
    </select>
    <button class="btn-gold">Cari</button>
    @if (request()->hasAny(['q', 'kategori']))
        <a href="{{ route('peserta.pustaka.index') }}" class="btn-ghost">Reset</a>
    @endif
</form>

<div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
    @forelse ($items as $p)
        <a href="{{ route('peserta.pustaka.show', $p) }}" class="card-cream block transition-shadow hover:shadow-lg hover:shadow-gold/20">
            <p class="text-sm text-gold-dark">{{ $p->category }}</p>
            <h2 class="mt-1 font-display text-xl">{{ $p->title }}</h2>
            <p class="mt-2 text-sm leading-6 text-umber">{{ \Illuminate\Support\Str::limit($p->summary, 120) }}</p>
            <p class="mt-3 text-xs text-umber">{{ $p->author ?: 'Tanpa penulis' }}</p>
        </a>
    @empty
        <div class="card-dark text-cream/80 md:col-span-2 xl:col-span-3">Tidak ada materi yang cocok.</div>
    @endforelse
</div>

<div class="mt-6 rounded-md bg-cream p-3 text-espresso">{{ $items->links() }}</div>
@endsection
