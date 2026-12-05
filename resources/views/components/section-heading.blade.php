@props(['eyebrow' => null, 'title'])

<div {{ $attributes->merge(['class' => 'max-w-2xl']) }}>
    @if ($eyebrow)
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{{ $eyebrow }}</p>
    @endif
    <h2 class="mt-2 text-4xl md:text-5xl">{{ $title }}</h2>
    @if (trim($slot))
        <p class="mt-4 leading-relaxed text-mocha">{{ $slot }}</p>
    @endif
</div>
