@extends('layouts.panel')
@section('title', $assessment->title)

@section('content')
<form method="POST" action="{{ route('peserta.asesmen.store', $assessment) }}" class="max-w-2xl space-y-4">
    @csrf

    @if ($errors->any())
        <div class="rounded-sm border border-red-400/60 bg-red-900/30 px-4 py-3 text-sm" role="alert">Masih ada pertanyaan yang belum dijawab. Pertanyaan yang terlewat ditandai di bawah.</div>
    @endif

    <p class="text-sm text-cream/70">Pilih seberapa sering pernyataan berikut menggambarkan dirimu belakangan ini.</p>

    @foreach ($assessment->questions as $q)
        <fieldset @class(['card-cream', 'ring-2 ring-red-600' => $errors->has('answers.'.$q->id)])>
            <legend class="sr-only">Pertanyaan {{ $loop->iteration }}</legend>
            <p class="mb-3">{{ $loop->iteration }}. {{ $q->question }}</p>
            <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
                @foreach (\App\Models\Assessment::OPTIONS as $value => $label)
                    <label class="flex cursor-pointer items-center gap-2 rounded-sm border border-tan/50 px-3 py-2 text-sm has-[:checked]:border-gold-dark has-[:checked]:bg-gold/25">
                        <input type="radio" class="accent-gold-dark" name="answers[{{ $q->id }}]" value="{{ $value }}" @checked((int) old('answers.'.$q->id) === $value)>
                        {{ $label }}
                    </label>
                @endforeach
            </div>
        </fieldset>
    @endforeach

    <div class="flex gap-3">
        <button class="btn-gold">Lihat hasil</button>
        <a href="{{ route('peserta.asesmen.index') }}" class="btn-ghost">Batal</a>
    </div>
</form>
@endsection
