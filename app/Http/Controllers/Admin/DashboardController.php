<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\AssessmentResult;
use App\Models\Journal;
use App\Models\LibraryItem;
use App\Models\StudySession;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'Peserta' => User::where('role', 'peserta')->count(),
            'Entri jurnal' => Journal::count(),
            'Hasil asesmen' => AssessmentResult::count(),
            'Kajian mendatang' => StudySession::where('starts_at', '>=', now())->count(),
            'Materi pustaka' => LibraryItem::count(),
        ];

        $recent = User::where('role', 'peserta')->latest()->take(5)->get();

        $stats = collect($stats)->map(fn ($v, $k) => ['label' => $k, 'value' => $v])->values();

        return Inertia::render('Admin/Dashboard', compact('stats', 'recent'));
    }
}
