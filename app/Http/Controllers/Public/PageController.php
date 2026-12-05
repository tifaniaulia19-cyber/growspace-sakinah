<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\LibraryItem;
use App\Models\StudySession;

class PageController extends Controller
{
    public function home()
    {
        $kajian = StudySession::where('is_published', true)
            ->where('starts_at', '>=', now())
            ->orderBy('starts_at')
            ->take(3)
            ->get();

        $pustaka = LibraryItem::where('is_published', true)->latest()->take(3)->get();

        return Inertia::render('Public/Home', compact('kajian', 'pustaka'));
    }

    public function documentation()
    {
        return Inertia::render('Public/Docs');
    }
}
