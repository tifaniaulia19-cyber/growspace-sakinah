@extends('layouts.panel')
@section('title', 'Kajian Muslimah')

@section('content')
<div class="mb-5 flex justify-end"><a href="{{ route('admin.kajian.create') }}" class="btn-gold">Tambah kajian</a></div>

<div class="card-cream overflow-x-auto">
    <table class="table-clean">
        <thead><tr><th>Kajian</th><th>Waktu</th><th>Pendaftar</th><th>Status</th><th></th></tr></thead>
        <tbody>
        @forelse ($items as $k)
            <tr>
                <td><p class="font-medium">{{ $k->title }}</p><p class="text-umber">{{ $k->speaker }} · {{ $k->is_online ? 'Online' : 'Tatap muka' }}</p></td>
                <td>{{ $k->starts_at->translatedFormat('d M Y, H:i') }}</td>
                <td>{{ $k->attendees_count }}</td>
                <td>{{ $k->is_published ? 'Terbit' : 'Draf' }}</td>
                <td class="whitespace-nowrap text-right">
                    <a href="{{ route('admin.kajian.edit', $k) }}" class="underline decoration-gold">Ubah</a>
                    <form method="POST" action="{{ route('admin.kajian.destroy', $k) }}" class="ml-3 inline" onsubmit="return confirm('Hapus kajian ini?')">
                        @csrf @method('DELETE')
                        <button class="text-red-800 underline">Hapus</button>
                    </form>
                </td>
            </tr>
        @empty
            <tr><td colspan="5" class="text-umber">Belum ada kajian.</td></tr>
        @endforelse
        </tbody>
    </table>
    <div class="mt-4">{{ $items->links() }}</div>
</div>
@endsection
