@extends('layouts.panel')
@section('title', 'Pustaka Sakinah')

@section('content')
<div class="mb-5 flex justify-end"><a href="{{ route('admin.pustaka.create') }}" class="btn-gold">Tambah materi</a></div>

<div class="card-cream overflow-x-auto">
    <table class="table-clean">
        <thead><tr><th>Materi</th><th>Kategori</th><th>Status</th><th></th></tr></thead>
        <tbody>
        @forelse ($items as $p)
            <tr>
                <td><p class="font-medium">{{ $p->title }}</p><p class="text-umber">{{ $p->author ?: 'Tanpa penulis' }}</p></td>
                <td>{{ $p->category }}</td>
                <td>{{ $p->is_published ? 'Terbit' : 'Draf' }}</td>
                <td class="whitespace-nowrap text-right">
                    <a href="{{ route('admin.pustaka.edit', $p) }}" class="underline decoration-gold">Ubah</a>
                    <form method="POST" action="{{ route('admin.pustaka.destroy', $p) }}" class="ml-3 inline" onsubmit="return confirm('Hapus materi ini?')">
                        @csrf @method('DELETE')
                        <button class="text-red-800 underline">Hapus</button>
                    </form>
                </td>
            </tr>
        @empty
            <tr><td colspan="4" class="text-umber">Belum ada materi.</td></tr>
        @endforelse
        </tbody>
    </table>
    <div class="mt-4">{{ $items->links() }}</div>
</div>
@endsection
