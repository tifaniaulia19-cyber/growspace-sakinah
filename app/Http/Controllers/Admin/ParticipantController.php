<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\User;

class ParticipantController extends Controller
{
    public function index()
    {
        $items = User::where('role', 'peserta')
            ->withCount(['journals', 'assessmentResults', 'attendedSessions'])
            ->latest()
            ->paginate(15);

        return Inertia::render('Admin/Peserta/Index', compact('items'));
    }

    public function show(User $user)
    {
        abort_if($user->isAdmin(), 404);

        // Isi jurnal bersifat pribadi: admin hanya melihat jumlahnya.
        $user->loadCount(['journals', 'attendedSessions']);
        $results = $user->assessmentResults()->with('assessment')->latest()->get();

        return Inertia::render('Admin/Peserta/Show', ['user' => $user, 'results' => $results]);
    }
}
