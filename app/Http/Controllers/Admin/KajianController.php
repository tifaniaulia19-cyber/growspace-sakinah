<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\StudySession;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KajianController extends Controller
{
    public function index()
    {
        $items = StudySession::withCount('attendees')->orderByDesc('starts_at')->paginate(10);

        return Inertia::render('Admin/Kajian/Index', compact('items'));
    }

    public function create()
    {
        return Inertia::render('Admin/Kajian/Form', ['item' => null]);
    }

    public function store(Request $request)
    {
        StudySession::create($this->data($request));

        return redirect()->route('admin.kajian.index')->with('status', 'Kajian ditambahkan.');
    }

    public function edit(StudySession $kajian)
    {
        return Inertia::render('Admin/Kajian/Form', ['item' => $kajian]);
    }

    public function update(Request $request, StudySession $kajian)
    {
        $kajian->update($this->data($request));

        return redirect()->route('admin.kajian.index')->with('status', 'Kajian diperbarui.');
    }

    public function destroy(StudySession $kajian)
    {
        $kajian->delete();

        return redirect()->route('admin.kajian.index')->with('status', 'Kajian dihapus.');
    }

    private function data(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'speaker' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:2000'],
            'location' => ['nullable', 'string', 'max:200'],
            'starts_at' => ['required', 'date'],
        ]);

        $data['is_online'] = $request->boolean('is_online');
        $data['is_published'] = $request->boolean('is_published');

        return $data;
    }
}
