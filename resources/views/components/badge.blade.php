@props(['tone' => 'sand'])

@php
    $tones = [
        'sand' => 'bg-sand/50 text-mocha',
        'gold' => 'bg-gold/20 text-mocha',
        'dark' => 'bg-espresso text-ivory',
    ];
@endphp

<span {{ $attributes->merge(['class' => 'inline-block rounded-full px-3 py-1 text-xs font-semibold '.($tones[$tone] ?? $tones['sand'])]) }}>
    {{ $slot }}
</span>
