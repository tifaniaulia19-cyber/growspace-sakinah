@extends('layouts.panel')
@section('title', 'Self Assessment')

@section('content')
<p class="mb-6 max-w-2xl text-sm leading-6 text-cream/70">Asesmen ini membantu kamu berefleksi. Hasilnya bukan diagnosis dan tidak menggantikan konsultasi dengan tenaga profesional.</p>

<div class="grid gap-4 md:grid-cols-2">
    @forelse ($items as $a)
        <div class="card-cream">
            <h2 class="font-display text-xl">{{ $a->title }}</h2>
            <p class="mt-2 text-sm leading-6 text-umber">{{ $a->description }}</p>
            <p class="mt-3 text-sm">{{ $a->questions_count }} pertanyaan</p>
            @if ($a->questions_count > 0)
                <a href="{{ route('peserta.asesmen.show', $a) }}" class="btn-dark mt-4">Mulai mengisi</a>
            @else
                <p class="mt-4 text-sm text-umber">Pertanyaan belum tersedia.</p>
            @endif
        </div>
    @empty
        <div class="card-dark md:col-span-2 text-cream/80">Belum ada asesmen aktif.</div>
    @endforelse
</div>

<div class="card-cream mt-8 overflow-x-auto">
    <h2 class="mb-4 font-display text-xl">Riwayat hasilmu</h2>
    <table class="table-clean">
        <thead><tr><th>Tanggal</th><th>Asesmen</th><th>Persen</th><th>Kategori</th><th></th></tr></thead>
        <tbody>
        @forelse ($history as $r)
            <tr>
                <td>{{ $r->created_at->translatedFormat('d M Y H:i') }}</td>
                <td>{{ $r->assessment->title ?? '—' }}</td>
                <td>{{ $r->percent }}%</td>
                <td>{{ $r->category }}</td>
                <td><a href="{{ route('peserta.asesmen.hasil', $r) }}" class="underline decoration-gold">Detail</a></td>
            </tr>
        @empty
            <tr><td colspan="5" class="text-umber">Belum ada riwayat.</td></tr>
        @endforelse
        </tbody>
    </table>
</div>
@endsection
