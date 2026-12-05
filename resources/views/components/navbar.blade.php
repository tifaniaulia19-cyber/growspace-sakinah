<header class="sticky top-0 z-40 border-b border-sand/60 bg-ivory/90 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="{{ route('home') }}" class="font-serif text-2xl font-bold text-espresso">
            Grow<span class="text-gold">Space</span>
        </a>

        <nav class="hidden items-center gap-8 text-sm font-medium text-mocha md:flex">
            <a href="{{ route('home') }}" class="hover:text-espresso">Beranda</a>
            <a href="{{ route('home') }}#tentang" class="hover:text-espresso">Tentang</a>
            <a href="{{ route('home') }}#kegiatan" class="hover:text-espresso">Kegiatan</a>
        </nav>

        <div class="hidden items-center gap-3 md:flex">
            @auth
                <x-button :href="auth()->user()->role === 'admin' ? route('admin.dashboard') : route('peserta.dashboard')">Dashboard</x-button>
                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <x-button type="submit" variant="ghost">Keluar</x-button>
                </form>
            @else
                <x-button :href="route('login')" variant="ghost">Masuk</x-button>
                <x-button :href="route('register')">Daftar</x-button>
            @endauth
        </div>

        <details class="relative md:hidden">
            <summary class="cursor-pointer list-none rounded-lg border border-sand px-3 py-2 text-sm text-mocha">Menu</summary>
            <div class="absolute right-0 mt-2 w-52 space-y-1 rounded-xl border border-sand bg-ivory p-3 shadow-soft">
                <a href="{{ route('home') }}" class="block rounded-lg px-3 py-2 text-sm hover:bg-sand/40">Beranda</a>
                <a href="{{ route('home') }}#tentang" class="block rounded-lg px-3 py-2 text-sm hover:bg-sand/40">Tentang</a>
                <a href="{{ route('home') }}#kegiatan" class="block rounded-lg px-3 py-2 text-sm hover:bg-sand/40">Kegiatan</a>
                @auth
                    <a href="{{ auth()->user()->role === 'admin' ? route('admin.dashboard') : route('peserta.dashboard') }}" class="block rounded-lg bg-espresso px-3 py-2 text-center text-sm text-ivory">Dashboard</a>
                    <form method="POST" action="{{ route('logout') }}">
                        @csrf
                        <button type="submit" class="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-sand/40">Keluar</button>
                    </form>
                @else
                    <a href="{{ route('login') }}" class="block rounded-lg px-3 py-2 text-sm hover:bg-sand/40">Masuk</a>
                    <a href="{{ route('register') }}" class="block rounded-lg bg-espresso px-3 py-2 text-center text-sm text-ivory">Daftar</a>
                @endauth
            </div>
        </details>
    </div>
</header>
