<?php

namespace App\Http\Controllers\Peserta;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\StudySession;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        return Inertia::render('Peserta/Dashboard', [
            'journalCount' => $user->journals()->count(),
            'lastJournal' => $user->journals()->latest('entry_date')->latest('id')->first(),
            'lastResult' => $user->assessmentResults()->with('assessment')->latest()->first(),
            'upcoming' => StudySession::where('is_published', true)
                ->where('starts_at', '>=', now())
                ->orderBy('starts_at')
                ->take(3)
                ->get(),
        ]);
    }
}
