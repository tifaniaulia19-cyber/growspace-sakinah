<?php

namespace App\Http\Controllers\Peserta;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\StudySession;

class KajianController extends Controller
{
    public function index()
    {
        $joined = auth()->user()->attendedSessions()->pluck('study_sessions.id')->all();

        $upcoming = StudySession::where('is_published', true)
            ->where('starts_at', '>=', now())
            ->orderBy('starts_at')
            ->get();

        $past = StudySession::where('is_published', true)
            ->where('starts_at', '<', now())
            ->orderByDesc('starts_at')
            ->take(6)
            ->get();

        return Inertia::render('Peserta/Kajian/Index', compact('upcoming', 'past', 'joined'));
    }

    public function toggle(StudySession $kajian)
    {
        abort_unless($kajian->is_published && $kajian->starts_at->isFuture(), 404);

        $changes = auth()->user()->attendedSessions()->toggle($kajian->id);
        $message = count($changes['attached']) ? 'Kamu terdaftar di kajian ini.' : 'Pendaftaran kajian dibatalkan.';

        return back()->with('status', $message);
    }
}
