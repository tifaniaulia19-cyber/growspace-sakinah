@extends('layouts.panel')
@section('title', 'Hasil Asesmen')

@section('content')
<div class="card-cream max-w-2xl">
    <p class="text-sm text-umber">{{ $result->assessment->title ?? 'Asesmen' }} · {{ $result->created_at->translatedFormat('d F Y, H:i') }}</p>
    <p class="mt-3 font-display text-6xl">{{ $result->percent }}%</p>
    <p class="font-display text-2xl italic text-gold-dark">{{ $result->category }}</p>

    <div class="mt-5 h-2 overflow-hidden rounded-full bg-cream-dark" role="progressbar" aria-valuenow="{{ $result->percent }}" aria-valuemin="0" aria-valuemax="100">
        <div class="h-full bg-gold-dark" style="width: {{ $result->percent }}%"></div>
    </div>
    <p class="mt-1 text-sm text-umber">Skor {{ $result->score }} dari {{ $result->max_score }}</p>

    <p class="mt-6 leading-7">{{ $result->advice }}</p>

    <h2 class="mb-3 mt-8 font-display text-xl">Jawabanmu</h2>
    <ul class="divide-y divide-tan/30 text-sm">
        @foreach ($result->assessment?->questions ?? [] as $q)
            @php $val = $result->answers[$q->id] ?? null; @endphp
            <li class="flex justify-between gap-4 py-2">
                <span>{{ $q->question }}</span>
                <span class="shrink-0 font-medium">{{ $val ? \App\Models\Assessment::OPTIONS[$val] : '—' }}</span>
            </li>
        @endforeach
    </ul>

    <div class="mt-8 flex flex-wrap gap-3">
        <a href="{{ route('peserta.jurnal.create') }}" class="btn-dark">Catat refleksi di jurnal</a>
        <a href="{{ route('peserta.asesmen.index') }}" class="btn border border-tan/50 hover:bg-cream-dark">Kembali</a>
    </div>
</div>
@endsection
