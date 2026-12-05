@props(['label', 'name', 'type' => 'text'])

<div>
    <label for="{{ $name }}" class="mb-1.5 block text-sm font-medium text-mocha">{{ $label }}</label>
    <input
        id="{{ $name }}"
        name="{{ $name }}"
        type="{{ $type }}"
        @if ($type !== 'password') value="{{ old($name) }}" @endif
        {{ $attributes->merge(['class' => 'w-full rounded-xl border border-sand bg-white/70 px-4 py-2.5 text-sm text-espresso placeholder:text-taupe focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40']) }}
    >
    @error($name)
        <p class="mt-1.5 text-xs text-red-700">{{ $message }}</p>
    @enderror
</div>
