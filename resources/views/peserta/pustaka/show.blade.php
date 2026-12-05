@extends('layouts.panel')
@section('title', $item->title)

@section('content')
<a href="{{ route('peserta.pustaka.index') }}" class="mb-4 inline-block text-sm text-cream/70 hover:text-gold">← Kembali ke pustaka</a>

<article class="card-cream prose-sakinah max-w-3xl">
    <p class="text-sm text-gold-dark">{{ $item->category }}@if ($item->author) · {{ $item->author }}@endif</p>
    <h2 class="mb-4 mt-1 font-display text-3xl">{{ $item->title }}</h2>
    <p class="italic text-umber">{{ $item->summary }}</p>
    <div class="rule-gold my-5"></div>
    <div class="whitespace-pre-line leading-7">{{ $item->content ?: 'Isi materi belum ditambahkan.' }}</div>

    @if ($item->url)
        <a href="{{ $item->url }}" target="_blank" rel="noopener noreferrer" class="btn-dark mt-6">Buka sumber asli</a>
    @endif
</article>
@endsection
