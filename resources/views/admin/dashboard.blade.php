@extends('layouts.panel')
@section('title', 'Ringkasan Admin')

@section('content')
<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
    @foreach ($stats as $label => $value)
        <div class="card-dark">
            <p class="font-display text-4xl text-gold">{{ $value }}</p>
            <p class="mt-1 text-sm text-cream/70">{{ $label }}</p>
        </div>
    @endforeach
</div>

<div class="mt-8 grid gap-6 lg:grid-cols-3">
    <div class="card-cream lg:col-span-2">
        <div class="mb-4 flex items-center justify-between">
            <h2 class="font-display text-xl">Peserta terbaru</h2>
            <a href="{{ route('admin.peserta.index') }}" class="text-sm underline decoration-gold">Semua peserta</a>
        </div>
        <table class="table-clean">
            <thead><tr><th>Nama</th><th>Email</th><th>Bergabung</th></tr></thead>
            <tbody>
            @forelse ($recent as $u)
                <tr>
                    <td><a class="underline decoration-gold" href="{{ route('admin.peserta.show', $u) }}">{{ $u->name }}</a></td>
                    <td>{{ $u->email }}</td>
                    <td>{{ $u->created_at->translatedFormat('d M Y') }}</td>
                </tr>
            @empty
                <tr><td colspan="3" class="text-umber">Belum ada peserta.</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>

    <div class="card-cream">
        <h2 class="mb-4 font-display text-xl">Kelola konten</h2>
        <div class="flex flex-col gap-2">
            <a class="btn-dark" href="{{ route('admin.kajian.create') }}">Tambah kajian</a>
            <a class="btn-dark" href="{{ route('admin.pustaka.create') }}">Tambah materi pustaka</a>
            <a class="btn-dark" href="{{ route('admin.asesmen.create') }}">Buat asesmen</a>
        </div>
    </div>
</div>
@endsection
