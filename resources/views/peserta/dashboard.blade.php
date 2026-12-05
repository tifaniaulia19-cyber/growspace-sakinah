@extends('layouts.panel')
@section('title', 'Ruang Peserta')

@section('content')
<p class="mb-6 font-display text-2xl italic text-cream/90">Assalamu’alaikum, {{ auth()->user()->name }}.</p>

<div class="grid gap-6 lg:grid-cols-3">
    <div class="card-cream">
        <p class="text-sm text-umber">Jurnal</p>
        <p class="font-display text-4xl">{{ $journalCount }}</p>
        @if ($lastJournal)
            <p class="mt-3 text-sm">Terakhir: <span class="font-medium">{{ $lastJournal->title }}</span><br><span class="text-umber">{{ $lastJournal->entry_date->translatedFormat('d F Y') }}</span></p>
        @else
            <p class="mt-3 text-sm text-umber">Belum ada entri.</p>
        @endif
        <a href="{{ route('peserta.jurnal.create') }}" class="btn-dark mt-4">Tulis jurnal</a>
    </div>

    <div class="card-cream">
        <p class="text-sm text-umber">Self assessment terakhir</p>
        @if ($lastResult)
            <p class="font-display text-4xl">{{ $lastResult->percent }}%</p>
            <p class="mt-3 text-sm">{{ $lastResult->assessment->title ?? '—' }}<br><span class="text-umber">{{ $lastResult->category }} · {{ $lastResult->created_at->translatedFormat('d M Y') }}</span></p>
            <a href="{{ route('peserta.asesmen.hasil', $lastResult) }}" class="btn-dark mt-4">Lihat hasil</a>
        @else
            <p class="mt-2 text-sm text-umber">Kamu belum mengisi asesmen.</p>
            <a href="{{ route('peserta.asesmen.index') }}" class="btn-dark mt-4">Mulai asesmen</a>
        @endif
    </div>

    <div class="card-cream">
        <p class="mb-3 text-sm text-umber">Kajian terdekat</p>
        @forelse ($upcoming as $k)
            <div class="mb-3 border-b border-tan/30 pb-3 last:border-0 last:pb-0">
                <p class="font-medium">{{ $k->title }}</p>
                <p class="text-sm text-umber">{{ $k->starts_at->translatedFormat('d M Y, H:i') }}</p>
            </div>
        @empty
            <p class="text-sm text-umber">Belum ada jadwal.</p>
        @endforelse
        <a href="{{ route('peserta.kajian.index') }}" class="btn-dark mt-2">Lihat jadwal</a>
    </div>
</div>
@endsection
