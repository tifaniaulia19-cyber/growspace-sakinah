@extends('layouts.panel')
@section('title', 'Jurnal')

@section('content')
<div class="mb-5 flex items-center justify-between">
    <p class="text-sm text-cream/70">Catatan ini hanya bisa dibaca olehmu.</p>
    <a href="{{ route('peserta.jurnal.create') }}" class="btn-gold">Tulis jurnal</a>
</div>

<div class="space-y-4">
    @forelse ($items as $j)
        <article class="card-cream">
            <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 class="font-display text-xl">{{ $j->title }}</h2>
                    <p class="text-sm text-umber">{{ $j->entry_date->translatedFormat('l, d F Y') }}@if ($j->mood_label) · {{ $j->mood_label }}@endif</p>
                </div>
                <div class="flex gap-3 text-sm">
                    <a href="{{ route('peserta.jurnal.edit', $j) }}" class="underline decoration-gold">Ubah</a>
                    <form method="POST" action="{{ route('peserta.jurnal.destroy', $j) }}" onsubmit="return confirm('Hapus entri ini?')">
                        @csrf @method('DELETE')
                        <button class="text-red-800 underline">Hapus</button>
                    </form>
                </div>
            </div>
            <p class="mt-3 whitespace-pre-line leading-7">{{ $j->content }}</p>
        </article>
    @empty
        <div class="card-dark text-center">
            <p class="mb-4 text-cream/80">Belum ada jurnal. Mulai dengan satu kalimat tentang harimu.</p>
            <a href="{{ route('peserta.jurnal.create') }}" class="btn-gold">Tulis jurnal pertama</a>
        </div>
    @endforelse
</div>

<div class="mt-6 rounded-md bg-cream p-3 text-espresso">{{ $items->links() }}</div>
@endsection
