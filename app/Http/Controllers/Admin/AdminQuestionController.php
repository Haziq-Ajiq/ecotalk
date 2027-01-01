<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lesson;
use App\Models\Question;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminQuestionController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalQuestions' => Question::count(),
                'questionsAddedToday' => Question::whereDate('created_at', today())->count(),
                'totalLessons' => Lesson::count(),
                'totalStudents' => User::where('is_admin', false)->count(),
                'newUsersThisWeek' => User::where('is_admin', false)
                    ->where('created_at', '>=', now()->subWeek())
                    ->count(),
            ],
            'lessons' => Lesson::with('studyMaterial')->get(['id', 'title', 'slug']),
            'questions' => Question::with('lesson:id,title,slug')->latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'lesson_id' => 'required|exists:lessons,id',
            'sentence' => 'required|string|max:500',
            'options' => 'required|array|size:4',
            'options.*' => 'required|string|max:255|distinct:ignore_case',
            'correct_answer' => [
                'required',
                'string',
                'max:255',
                Rule::in($request->input('options', [])),
            ],
            'explanation' => 'required|string|max:1000',
        ], [
            'correct_answer.in' => 'The correct answer must match one of the options.',
            'options.*.distinct' => 'All four options must be unique.',
        ]);

        Question::create($validated);

        return redirect()->back()->with('success', 'Question created successfully.');
    }

    public function update(Request $request, Question $question)
    {
        $validated = $request->validate([
            'lesson_id' => 'required|exists:lessons,id',
            'sentence' => 'required|string|max:500',
            'options' => 'required|array|size:4',
            'options.*' => 'required|string|max:255|distinct:ignore_case',
            'correct_answer' => [
                'required',
                'string',
                'max:255',
                Rule::in($request->input('options', [])),
            ],
            'explanation' => 'required|string|max:1000',
        ], [
            'correct_answer.in' => 'The correct answer must match one of the options.',
            'options.*.distinct' => 'All four options must be unique.',
        ]);

        $question->update($validated);

        return redirect()->back()->with('success', 'Question updated successfully.');
    }

    public function destroy(Question $question)
    {
        $question->delete();

        return redirect()->back()->with('success', 'Question deleted.');
    }
}
