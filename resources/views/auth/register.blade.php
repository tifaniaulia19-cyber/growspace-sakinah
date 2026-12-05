@extends('layouts.site')
@section('title', 'Daftar')

@section('content')
<section class="pattern-star flex min-h-[calc(100vh-130px)] items-center justify-center px-5 py-16">
    <div class="card-cream w-full max-w-md p-8">
        <p class="font-display text-lg italic text-gold-dark">Mulai perjalananmu</p>
        <h2 class="heading-caps mb-6 mt-1 text-3xl">Daftar</h2>

        <form method="POST" action="{{ route('register.store') }}" class="space-y-4">
            @csrf
            <div>
                <label class="label" for="name">Nama lengkap</label>
                <input class="field" id="name" name="name" value="{{ old('name') }}" required autofocus autocomplete="name">
                @error('name') <p class="field-error">{{ $message }}</p> @enderror
            </div>
            <div>
                <label class="label" for="email">Email</label>
                <input class="field" id="email" type="email" name="email" value="{{ old('email') }}" required autocomplete="email">
                @error('email') <p class="field-error">{{ $message }}</p> @enderror
            </div>
            <div>
                <label class="label" for="password">Password (minimal 8 karakter)</label>
                <input class="field" id="password" type="password" name="password" required autocomplete="new-password">
                @error('password') <p class="field-error">{{ $message }}</p> @enderror
            </div>
            <div>
                <label class="label" for="password_confirmation">Ulangi password</label>
                <input class="field" id="password_confirmation" type="password" name="password_confirmation" required autocomplete="new-password">
            </div>
            <button class="btn-dark w-full">Buat akun peserta</button>
        </form>

        <p class="mt-6 text-center text-sm text-umber">
            Sudah punya akun? <a href="{{ route('login') }}" class="font-medium text-espresso underline decoration-gold">Masuk</a>
        </p>
    </div>
</section>
@endsection
