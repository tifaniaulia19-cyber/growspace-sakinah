@extends('layouts.panel')
@section('title', $item ? 'Kelola Asesmen' : 'Buat Asesmen')

@section('content')
<div class="grid gap-6 lg:grid-cols-2">
    <form method="POST" action="{{ $item ? route('admin.asesmen.update', $item) : route('admin.asesmen.store') }}" class="card-cream space-y-4">
        @csrf
        @if ($item) @method('PUT') @endif

        <div>
            <label class="label" for="title">Judul</label>
            <input class="field" id="title" name="title" value="{{ old('title', $item?->title) }}" required>
            @error('title') <p class="field-error">{{ $message }}</p> @enderror
        </div>
        <div>
            <label class="label" for="description">Deskripsi</label>
            <textarea class="field" id="description" name="description" rows="4">{{ old('description', $item?->description) }}</textarea>
            @error('description') <p class="field-error">{{ $message }}</p> @enderror
        </div>
        <label class="flex items-center gap-2 text-sm"><input type="checkbox" class="check" name="is_active" value="1" @checked(old('is_active', $item?->is_active ?? true))> Aktif (bisa diisi peserta)</label>
        <div class="flex gap-3 pt-2">
            <button class="btn-dark">Simpan</button>
            <a href="{{ route('admin.asesmen.index') }}" class="btn border border-tan/50 text-espresso hover:bg-cream-dark">Kembali</a>
        </div>
    </form>

    @if ($item)
        <div class="space-y-6">
            <div class="card-dark grid grid-cols-2 gap-4">
                <div><p class="font-display text-3xl text-gold">{{ $item->results_count }}</p><p class="text-sm text-cream/70">Hasil masuk</p></div>
                <div><p class="font-display text-3xl text-gold">{{ $item->results_count ? $average.'%' : '—' }}</p><p class="text-sm text-cream/70">Rata-rata skor</p></div>
            </div>

            <div class="card-cream">
                <h2 class="mb-1 font-display text-xl">Pertanyaan</h2>
                <p class="mb-4 text-sm text-umber">Tulis sebagai pernyataan positif, karena skor tinggi dianggap kondisi yang baik. Jawaban berskala 1 sampai 4.</p>

                <ul class="mb-5 divide-y divide-tan/30">
                    @forelse ($item->questions as $q)
                        <li class="flex items-start justify-between gap-4 py-3 text-sm">
                            <span>{{ $loop->iteration }}. {{ $q->question }}</span>
                            <form method="POST" action="{{ route('admin.pertanyaan.destroy', $q) }}" onsubmit="return confirm('Hapus pertanyaan ini?')">
                                @csrf @method('DELETE')
                                <button class="text-red-800 underline">Hapus</button>
                            </form>
                        </li>
                    @empty
                        <li class="py-3 text-sm text-umber">Belum ada pertanyaan.</li>
                    @endforelse
                </ul>

                <form method="POST" action="{{ route('admin.asesmen.pertanyaan.store', $item) }}" class="space-y-3">
                    @csrf
                    <label class="label" for="question">Pertanyaan baru</label>
                    <textarea class="field" id="question" name="question" rows="2" required>{{ old('question') }}</textarea>
                    @error('question') <p class="field-error">{{ $message }}</p> @enderror
                    <button class="btn-dark">Tambah pertanyaan</button>
                </form>
            </div>
        </div>
    @endif
</div>
@endsection
