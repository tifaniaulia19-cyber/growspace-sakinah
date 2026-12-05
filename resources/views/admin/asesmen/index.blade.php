@extends('layouts.panel')
@section('title', 'Self Assessment')

@section('content')
<div class="mb-5 flex justify-end"><a href="{{ route('admin.asesmen.create') }}" class="btn-gold">Buat asesmen</a></div>

<div class="card-cream overflow-x-auto">
    <table class="table-clean">
        <thead><tr><th>Asesmen</th><th>Pertanyaan</th><th>Hasil masuk</th><th>Status</th><th></th></tr></thead>
        <tbody>
        @forelse ($items as $a)
            <tr>
                <td class="font-medium">{{ $a->title }}</td>
                <td>{{ $a->questions_count }}</td>
                <td>{{ $a->results_count }}</td>
                <td>{{ $a->is_active ? 'Aktif' : 'Nonaktif' }}</td>
                <td class="whitespace-nowrap text-right">
                    <a href="{{ route('admin.asesmen.edit', $a) }}" class="underline decoration-gold">Kelola</a>
                    <form method="POST" action="{{ route('admin.asesmen.destroy', $a) }}" class="ml-3 inline" onsubmit="return confirm('Hapus asesmen beserta semua hasilnya?')">
                        @csrf @method('DELETE')
                        <button class="text-red-800 underline">Hapus</button>
                    </form>
                </td>
            </tr>
        @empty
            <tr><td colspan="5" class="text-umber">Belum ada asesmen.</td></tr>
        @endforelse
        </tbody>
    </table>
    <div class="mt-4">{{ $items->links() }}</div>
</div>
@endsection
