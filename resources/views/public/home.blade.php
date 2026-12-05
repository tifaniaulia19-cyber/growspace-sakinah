@extends('layouts.site')
@section('title', 'Ruang Tumbuh Muslimah')

@section('content')
@php $hasHero = file_exists(public_path('images/hero.jpg')); @endphp

{{-- HERO --}}
<section class="relative isolate overflow-hidden border-b border-gold/20">
    <div class="absolute inset-0 -z-10 bg-gradient-to-br from-espresso via-umber/70 to-ink"
         @if($hasHero) style="background-image:linear-gradient(rgba(13,10,8,.55),rgba(13,10,8,.7)),url('{{ asset('images/hero.jpg') }}');background-size:cover;background-position:center" @endif></div>
    <div class="pattern-star absolute inset-0 -z-10 opacity-80"></div>

    <div class="mx-auto flex min-h-[78vh] max-w-4xl flex-col items-center justify-center px-5 py-24 text-center">
        <p class="font-display text-2xl italic text-cream/90">Ruang tumbuh untuk muslimah</p>
        <h1 class="heading-caps mt-3 text-4xl leading-tight sm:text-6xl">Perjalanan sakinah dimulai dari sini</h1>
        <div class="rule-gold my-6 max-w-xs"></div>
        <p class="max-w-xl text-sm uppercase tracking-[0.2em] text-cream/75">Menulis jurnal, mengenali diri, membaca pustaka, dan mengikuti kajian dalam satu tempat.</p>

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            @auth
                <a href="{{ route('dashboard') }}" class="btn-gold">Buka Dashboard</a>
            @else
                <a href="{{ route('register') }}" class="btn-gold">Bergabung</a>
                <a href="{{ route('login') }}" class="btn-ghost">Masuk</a>
            @endauth
            <a href="{{ route('docs') }}" class="btn-ghost">Baca dokumentasi</a>
        </div>
    </div>
</section>

{{-- TENTANG --}}
<section class="bg-espresso">
    <div class="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div class="pattern-star relative aspect-[4/5] max-w-sm rounded-sm border border-gold/40 bg-ink/60 md:justify-self-center">
            <div class="absolute inset-4 flex items-end border border-gold/30 p-6">
                <p class="font-display text-2xl italic leading-snug text-cream/90">Hati yang tenang tumbuh dari kebiasaan kecil yang dijaga.</p>
            </div>
        </div>

        <div>
            <p class="text-sm text-cream/60">Tentang GrowSpace</p>
            <h2 class="mt-2 font-display text-4xl"><span class="italic">Halo,</span> ini ruangmu.</h2>
            <div class="rule-gold my-5"></div>
            <p class="mb-4 max-w-prose leading-7 text-cream/85">GrowSpace membantu muslimah mengenali kondisi diri dan menjaga kebiasaan baik secara bertahap. Semua catatan pribadi hanya bisa dibaca oleh pemiliknya, sedangkan admin mengelola materi kajian, pustaka, dan asesmen.</p>
            <ul class="mt-6 space-y-3 text-sm">
                @foreach (['Catatan jurnal bersifat pribadi, admin tidak membaca isinya.', 'Asesmen untuk refleksi diri, bukan diagnosis.', 'Materi dan jadwal kajian diperbarui oleh admin.'] as $point)
                    <li class="flex items-start gap-3"><span class="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[2px] bg-gold text-[10px] font-bold text-espresso">✓</span>{{ $point }}</li>
                @endforeach
            </ul>
        </div>
    </div>
</section>

{{-- FITUR --}}
<section id="fitur" class="border-y border-gold/20 bg-ink">
    <div class="mx-auto max-w-6xl px-5 py-20">
        <div class="mb-10 text-center">
            <p class="font-display text-2xl italic">Semua tentang</p>
            <h2 class="heading-caps text-4xl sm:text-5xl">Fitur untuk peserta</h2>
        </div>

        <div class="mx-auto max-w-3xl rounded-sm bg-cream p-5 text-espresso sm:p-8">
            <div class="space-y-4">
                @foreach ([
                    ['Jurnal harian', 'Tulis perasaan dan syukur harian lengkap dengan suasana hati. Hanya kamu yang bisa membacanya.'],
                    ['Self assessment', 'Jawab pernyataan singkat, lihat skor dan kategori, lalu pantau perkembanganmu dari waktu ke waktu.'],
                    ['Pustaka Sakinah', 'Perpustakaan ringkas berisi bacaan pilihan yang bisa dicari berdasarkan kategori.'],
                    ['Kajian Muslimah', 'Lihat jadwal kajian, daftar dengan satu klik, dan batalkan kapan saja sebelum acara.'],
                ] as [$title, $text])
                    <div class="flex gap-4 rounded-sm border border-tan/50 p-4">
                        <span class="mt-1 grid size-4 shrink-0 place-items-center rounded-[2px] bg-gold text-[10px] font-bold">✓</span>
                        <div>
                            <h3 class="font-display text-xl">{{ $title }}</h3>
                            <p class="mt-1 text-sm leading-6 text-umber">{{ $text }}</p>
                        </div>
                    </div>
                @endforeach
            </div>
            <div class="mt-8 text-center">
                <a href="{{ route('docs') }}" class="btn-dark">Lihat dokumentasi</a>
            </div>
        </div>
    </div>
</section>

{{-- KAJIAN & PUSTAKA --}}
<section class="bg-espresso">
    <div class="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
            <h2 class="heading-caps text-3xl">Kajian mendatang</h2>
            <div class="rule-gold my-4"></div>
            @forelse ($kajian as $k)
                <article class="mb-4 border border-gold/25 p-5">
                    <p class="text-sm text-gold">{{ $k->starts_at->translatedFormat('l, d F Y · H:i') }}</p>
                    <h3 class="mt-1 font-display text-xl">{{ $k->title }}</h3>
                    <p class="mt-1 text-sm text-cream/70">{{ $k->speaker }} · {{ $k->is_online ? 'Online' : 'Tatap muka' }}</p>
                </article>
            @empty
                <p class="text-sm text-cream/60">Belum ada kajian terjadwal.</p>
            @endforelse
        </div>

        <div>
            <h2 class="heading-caps text-3xl">Pustaka terbaru</h2>
            <div class="rule-gold my-4"></div>
            @forelse ($pustaka as $p)
                <article class="mb-4 border border-gold/25 p-5">
                    <p class="text-sm text-gold">{{ $p->category }}</p>
                    <h3 class="mt-1 font-display text-xl">{{ $p->title }}</h3>
                    <p class="mt-1 text-sm leading-6 text-cream/70">{{ \Illuminate\Support\Str::limit($p->summary, 110) }}</p>
                </article>
            @empty
                <p class="text-sm text-cream/60">Belum ada materi pustaka.</p>
            @endforelse
        </div>
    </div>
</section>

{{-- CTA --}}
<section class="pattern-star bg-ink">
    <div class="mx-auto max-w-3xl px-5 py-20 text-center">
        <h2 class="heading-caps text-4xl">Siap mulai menulis?</h2>
        <p class="mt-3 text-cream/70">Daftar gratis dan buat jurnal pertamamu hari ini.</p>
        <div class="mt-8">
            @auth
                <a href="{{ route('dashboard') }}" class="btn-gold">Buka Dashboard</a>
            @else
                <a href="{{ route('register') }}" class="btn-gold">Buat akun</a>
            @endauth
        </div>
    </div>
</section>
@endsection
