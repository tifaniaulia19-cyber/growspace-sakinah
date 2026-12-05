@php
    $isAdmin = auth()->user()->isAdmin();
    $nav = $isAdmin
        ? [
            ['Ringkasan', 'admin.dashboard', 'admin.dashboard'],
            ['Peserta', 'admin.peserta.index', 'admin.peserta.*'],
            ['Kajian Muslimah', 'admin.kajian.index', 'admin.kajian.*'],
            ['Pustaka Sakinah', 'admin.pustaka.index', 'admin.pustaka.*'],
            ['Self Assessment', 'admin.asesmen.index', 'admin.asesmen.*'],
        ]
        : [
            ['Ringkasan', 'peserta.dashboard', 'peserta.dashboard'],
            ['Jurnal', 'peserta.jurnal.index', 'peserta.jurnal.*'],
            ['Self Assessment', 'peserta.asesmen.index', 'peserta.asesmen.*'],
            ['Pustaka Sakinah', 'peserta.pustaka.index', 'peserta.pustaka.*'],
            ['Kajian Muslimah', 'peserta.kajian.index', 'peserta.kajian.*'],
        ];
@endphp
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Dashboard') — GrowSpace</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen md:flex">
    <aside class="border-b border-gold/20 bg-espresso md:min-h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div class="flex items-center justify-between px-5 py-4 md:block">
            <a href="{{ route('home') }}" class="font-display text-xl tracking-wide">
                <span class="italic text-gold">Grow</span>Space
            </a>
            <p class="text-xs text-cream/60 md:mt-1">{{ $isAdmin ? 'Panel Admin' : 'Ruang Peserta' }}</p>
        </div>

        <nav class="flex gap-1 overflow-x-auto px-3 pb-3 md:block md:space-y-1 md:pb-0">
            @foreach ($nav as [$label, $route, $pattern])
                <a href="{{ route($route) }}"
                   @class([
                       'whitespace-nowrap rounded-sm px-3 py-2 text-sm md:block',
                       'bg-gold text-espresso font-medium' => request()->routeIs($pattern),
                       'text-cream/80 hover:bg-gold/10' => ! request()->routeIs($pattern),
                   ])>{{ $label }}</a>
            @endforeach
            <a href="{{ route('docs') }}" class="whitespace-nowrap rounded-sm px-3 py-2 text-sm text-cream/80 hover:bg-gold/10 md:block">Dokumentasi</a>
        </nav>
    </aside>

    <div class="min-w-0 flex-1">
        <header class="flex items-center justify-between border-b border-gold/20 px-5 py-4 md:px-8">
            <h1 class="font-display text-2xl">@yield('title', 'Dashboard')</h1>
            <div class="flex items-center gap-4 text-sm">
                <span class="hidden text-cream/70 sm:inline">{{ auth()->user()->name }}</span>
                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button class="btn-ghost !px-4 !py-1.5 !text-xs">Keluar</button>
                </form>
            </div>
        </header>

        <main class="px-5 py-8 md:px-8">
            @include('partials.flash')
            @yield('content')
        </main>
    </div>
</body>
</html>
