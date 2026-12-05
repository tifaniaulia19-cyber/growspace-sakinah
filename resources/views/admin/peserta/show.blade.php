@extends('layouts.panel')
@section('title', $user->name)

@section('content')
<a href="{{ route('admin.peserta.index') }}" class="mb-4 inline-block text-sm text-cream/70 hover:text-gold">← Kembali ke daftar peserta</a>

<div class="grid gap-4 sm:grid-cols-3">
    <div class="card-dark"><p class="text-sm text-cream/70">Email</p><p class="mt-1 break-all">{{ $user->email }}</p></div>
    <div class="card-dark"><p class="text-sm text-cream/70">Entri jurnal</p><p class="mt-1 font-display text-3xl text-gold">{{ $user->journals_count }}</p><p class="mt-1 text-xs text-cream/50">Isi jurnal pribadi, tidak ditampilkan.</p></div>
    <div class="card-dark"><p class="text-sm text-cream/70">Kajian diikuti</p><p class="mt-1 font-display text-3xl text-gold">{{ $user->attended_sessions_count }}</p></div>
</div>

<div class="card-cream mt-6 overflow-x-auto">
    <h2 class="mb-4 font-display text-xl">Riwayat self assessment</h2>
    <table class="table-clean">
        <thead><tr><th>Asesmen</th><th>Skor</th><th>Persen</th><th>Kategori</th><th>Tanggal</th></tr></thead>
        <tbody>
        @forelse ($results as $r)
            <tr>
                <td>{{ $r->assessment->title ?? '—' }}</td>
                <td>{{ $r->score }}/{{ $r->max_score }}</td>
                <td>{{ $r->percent }}%</td>
                <td>{{ $r->category }}</td>
                <td>{{ $r->created_at->translatedFormat('d M Y H:i') }}</td>
            </tr>
        @empty
            <tr><td colspan="5" class="text-umber">Belum mengisi asesmen.</td></tr>
        @endforelse
        </tbody>
    </table>
</div>
@endsection
