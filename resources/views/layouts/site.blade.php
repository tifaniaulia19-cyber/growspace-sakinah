<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'GrowSpace') — GrowSpace</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen">
    <header class="sticky top-0 z-30 border-b border-gold/20 bg-espresso/95 backdrop-blur">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
            <a href="{{ route('home') }}" class="font-display text-lg tracking-wide">
                <span class="italic text-gold">Grow</span>Space
            </a>
            <nav class="flex items-center gap-5 text-xs uppercase tracking-[0.18em] text-cream/80">
                <a href="{{ route('home') }}" class="hidden hover:text-gold sm:inline">Beranda</a>
                <a href="{{ route('home') }}#fitur" class="hidden hover:text-gold sm:inline">Fitur</a>
                <a href="{{ route('docs') }}" class="hover:text-gold">Dokumentasi</a>
                @auth
                    <a href="{{ route('dashboard') }}" class="btn-gold !px-4 !py-2 !text-xs">Dashboard</a>
                @else
                    <a href="{{ route('login') }}" class="hover:text-gold">Masuk</a>
                    <a href="{{ route('register') }}" class="btn-gold !px-4 !py-2 !text-xs">Daftar</a>
                @endauth
            </nav>
        </div>
    </header>

    <main>@yield('content')</main>

    <footer class="border-t border-gold/20 bg-ink">
        <div class="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
            <p><span class="font-display text-cream"><span class="italic text-gold">Grow</span>Space</span> — ruang tumbuh muslimah.</p>
            <p>© {{ date('Y') }} GrowSpace. <a href="{{ route('docs') }}" class="underline decoration-gold/50 hover:text-gold">Dokumentasi</a></p>
        </div>
    </footer>
</body>
</html>
