@extends('layouts.panel')
@section('title', 'Peserta')

@section('content')
<div class="card-cream overflow-x-auto">
    <table class="table-clean">
        <thead><tr><th>Nama</th><th>Email</th><th>Jurnal</th><th>Asesmen</th><th>Kajian</th><th>Bergabung</th></tr></thead>
        <tbody>
        @forelse ($items as $u)
            <tr>
                <td><a class="underline decoration-gold" href="{{ route('admin.peserta.show', $u) }}">{{ $u->name }}</a></td>
                <td>{{ $u->email }}</td>
                <td>{{ $u->journals_count }}</td>
                <td>{{ $u->assessment_results_count }}</td>
                <td>{{ $u->attended_sessions_count }}</td>
                <td>{{ $u->created_at->translatedFormat('d M Y') }}</td>
            </tr>
        @empty
            <tr><td colspan="6" class="text-umber">Belum ada peserta.</td></tr>
        @endforelse
        </tbody>
    </table>
    <div class="mt-4">{{ $items->links() }}</div>
</div>
@endsection
