@props(['href' => null, 'variant' => 'primary'])

@php
    $base = 'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gold';
    $styles = [
        'primary' => 'bg-espresso text-ivory hover:bg-mocha',
        'gold'    => 'bg-gold text-espresso hover:brightness-95',
        'outline' => 'border border-mocha text-mocha hover:bg-mocha hover:text-ivory',
        'ghost'   => 'text-mocha hover:bg-sand/40',
    ];
    $class = $base.' '.($styles[$variant] ?? $styles['primary']);
@endphp

@if ($href)
    <a href="{{ $href }}" {{ $attributes->merge(['class' => $class]) }}>{{ $slot }}</a>
@else
    <button {{ $attributes->merge(['class' => $class, 'type' => 'button']) }}>{{ $slot }}</button>
@endif
