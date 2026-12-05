<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Masuk') — GrowSpace</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen">
    <div class="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-10">
        <a href="{{ route('home') }}" class="mb-8 text-center font-serif text-3xl font-bold">
            Grow<span class="text-gold">Space</span>
        </a>

        <x-card class="p-8">
            @yield('content')
        </x-card>

        <p class="mt-6 text-center text-xs text-taupe">Komunitas Muslimah Sakinah Jambi</p>
    </div>
</body>
</html>
