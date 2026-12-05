@if (session('status'))
    <div class="mb-6 rounded-sm border border-gold/50 bg-gold/15 px-4 py-3 text-sm text-cream" role="status">
        {{ session('status') }}
    </div>
@endif
