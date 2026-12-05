<?php

namespace App\Http\Controllers\Peserta;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Models\AssessmentResult;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AssessmentController extends Controller
{
    public function index()
    {
        $items = Assessment::where('is_active', true)->withCount('questions')->latest()->get();
        $history = auth()->user()->assessmentResults()->with('assessment')->latest()->take(10)->get();

        return Inertia::render('Peserta/Asesmen/Index', compact('items', 'history'));
    }

    public function show(Assessment $assessment)
    {
        abort_unless($assessment->is_active, 404);
        $assessment->load('questions');

        return Inertia::render('Peserta/Asesmen/Show', ['assessment' => $assessment, 'options' => Assessment::OPTIONS]);
    }

    public function store(Request $request, Assessment $assessment)
    {
        abort_unless($assessment->is_active, 404);

        $questions = $assessment->questions()->get();
        abort_if($questions->isEmpty(), 404);

        $rules = ['answers' => ['required', 'array']];
        foreach ($questions as $q) {
            $rules["answers.{$q->id}"] = ['required', 'integer', 'between:1,4'];
        }

        $request->validate($rules);

        $answers = [];
        foreach ($questions as $q) {
            $answers[$q->id] = (int) $request->input("answers.{$q->id}");
        }

        $result = AssessmentResult::create([
            'user_id' => auth()->id(),
            'assessment_id' => $assessment->id,
            'score' => array_sum($answers),
            'max_score' => $questions->count() * 4,
            'answers' => $answers,
        ]);

        return redirect()->route('peserta.asesmen.hasil', $result);
    }

    public function result(AssessmentResult $result)
    {
        abort_unless($result->user_id === auth()->id(), 403);
        $result->load('assessment.questions');

        return Inertia::render('Peserta/Asesmen/Hasil', ['result' => $result, 'options' => Assessment::OPTIONS]);
    }
}
