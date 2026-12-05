<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Models\AssessmentQuestion;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AssessmentController extends Controller
{
    public function index()
    {
        $items = Assessment::withCount(['questions', 'results'])->latest()->paginate(10);

        return Inertia::render('Admin/Asesmen/Index', compact('items'));
    }

    public function create()
    {
        return Inertia::render('Admin/Asesmen/Form', ['item' => null, 'average' => 0]);
    }

    public function store(Request $request)
    {
        $assessment = Assessment::create($this->data($request));

        return redirect()->route('admin.asesmen.edit', $assessment)
            ->with('status', 'Asesmen dibuat. Tambahkan pertanyaannya.');
    }

    public function edit(Assessment $assessment)
    {
        $assessment->load('questions')->loadCount('results');
        $average = (int) round($assessment->results()->get()->avg('percent') ?? 0);

        return Inertia::render('Admin/Asesmen/Form', ['item' => $assessment, 'average' => $average]);
    }

    public function update(Request $request, Assessment $assessment)
    {
        $assessment->update($this->data($request));

        return redirect()->route('admin.asesmen.edit', $assessment)->with('status', 'Asesmen diperbarui.');
    }

    public function destroy(Assessment $assessment)
    {
        $assessment->delete();

        return redirect()->route('admin.asesmen.index')->with('status', 'Asesmen dihapus.');
    }

    public function storeQuestion(Request $request, Assessment $assessment)
    {
        $data = $request->validate(['question' => ['required', 'string', 'max:500']]);

        $assessment->questions()->create([
            'question' => $data['question'],
            'sort' => ($assessment->questions()->max('sort') ?? 0) + 1,
        ]);

        return back()->with('status', 'Pertanyaan ditambahkan.');
    }

    public function destroyQuestion(AssessmentQuestion $question)
    {
        $question->delete();

        return back()->with('status', 'Pertanyaan dihapus.');
    }

    private function data(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        $data['is_active'] = $request->boolean('is_active');

        return $data;
    }
}
