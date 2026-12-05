@extends('layouts.panel')
@section('title', 'Kajian Muslimah')

@section('content')
<h2 class="mb-4 font-display text-2xl">Akan datang</h2>
<div class="grid gap-4 md:grid-cols-2">
    @forelse ($upcoming as $k)
        @php $isJoined = in_array($k->id, $joined); @endphp
        <div class="card-cream">
            <p class="text-sm text-gold-dark">{{ $k->starts_at->translatedFormat('l, d F Y · H:i') }}</p>
            <h3 class="mt-1 font-display text-xl">{{ $k->title }}</h3>
            <p class="text-sm text-umber">{{ $k->speaker }} · {{ $k->is_online ? 'Online' : 'Tatap muka' }}</p>
            @if ($k->location) <p class="mt-2 text-sm">{{ $k->location }}</p> @endif
            @if ($k->description) <p class="mt-2 text-sm leading-6 text-umber">{{ $k->description }}</p> @endif

            <form method="POST" action="{{ route('peserta.kajian.toggle', $k) }}" class="mt-4">
                @csrf
                @if ($isJoined)
                    <button class="btn border border-tan/60 text-espresso hover:bg-cream-dark">✓ Terdaftar — batalkan</button>
                @else
                    <button class="btn-dark">Daftar kajian</button>
                @endif
            </form>
        </div>
    @empty
        <div class="card-dark text-cream/80 md:col-span-2">Belum ada kajian terjadwal.</div>
    @endforelse
</div>

@if ($past->isNotEmpty())
    <h2 class="mb-4 mt-10 font-display text-2xl">Sudah berlalu</h2>
    <div class="grid gap-4 md:grid-cols-2">
        @foreach ($past as $k)
            <div class="card-dark">
                <p class="text-sm text-gold">{{ $k->starts_at->translatedFormat('d F Y') }}</p>
                <h3 class="font-display text-lg">{{ $k->title }}</h3>
                <p class="text-sm text-cream/70">{{ $k->speaker }}@if (in_array($k->id, $joined)) · kamu terdaftar @endif</p>
            </div>
        @endforeach
    </div>
@endif
@endsection
