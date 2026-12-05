@extends('layouts.site')
@section('title', 'Masuk')

@section('content')
<section class="pattern-star flex min-h-[calc(100vh-130px)] items-center justify-center px-5 py-16">
    <div class="card-cream w-full max-w-md p-8">
        <p class="font-display text-lg italic text-gold-dark">Selamat datang kembali</p>
        <h2 class="heading-caps mb-6 mt-1 text-3xl">Masuk</h2>

        <form method="POST" action="{{ route('login.store') }}" class="space-y-4">
            @csrf
            <div>
                <label class="label" for="email">Email</label>
                <input class="field" id="email" type="email" name="email" value="{{ old('email') }}" required autofocus autocomplete="email">
                @error('email') <p class="field-error">{{ $message }}</p> @enderror
            </div>
            <div>
                <label class="label" for="password">Password</label>
                <input class="field" id="password" type="password" name="password" required autocomplete="current-password">
                @error('password') <p class="field-error">{{ $message }}</p> @enderror
            </div>
            <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="remember" class="check"> Ingat saya</label>
            <button class="btn-dark w-full">Masuk</button>
        </form>

        <p class="mt-6 text-center text-sm text-umber">
            Belum punya akun? <a href="{{ route('register') }}" class="font-medium text-espresso underline decoration-gold">Daftar</a>
        </p>

        @if (app()->environment('local'))
            <div class="mt-6 rounded-sm border border-tan/40 bg-cream-dark/60 p-3 text-xs text-umber">
                <p class="mb-1 font-medium">Akun contoh (lokal)</p>
                <p>Admin: admin@sakinahjambi.test / password</p>
                <p>Peserta: peserta@sakinahjambi.test / password</p>
            </div>
        @endif
    </div>
</section>
@endsection
