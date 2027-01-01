<?php

use \App\Http\Controllers\Admin\AdminQuestionController;
use App\Http\Controllers\ProfileController;
use App\Models\Lesson;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\UserProgress;
use App\Models\Question;
use App\Http\Controllers\Admin\AdminStudyMaterialController;

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminQuestionController::class, 'index'])->name('dashboard');
    Route::post('/questions', [AdminQuestionController::class, 'store'])->name('questions.store');
    Route::put('/questions/{question}', [AdminQuestionController::class, 'update'])->name('questions.update');
    Route::delete('/questions/{question}', [AdminQuestionController::class, 'destroy'])->name('questions.destroy');
    Route::put('/lessons/{lesson}/study-material', [AdminStudyMaterialController::class, 'upsert'])->name('study-materials.upsert');
    Route::delete('/lessons/{lesson}/study-material', [AdminStudyMaterialController::class, 'destroy'])->name('study-materials.destroy');
});

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'auth' => ['user' => Auth::user()]
    ]);
});

Route::get('/dashboard', function () {
    $userId = Auth::id();

    $totalAttempts = UserProgress::where('user_id', $userId)->count();
    $correctAttempts = UserProgress::where('user_id', $userId)->where('is_correct', true)->count();
    $accuracy = $totalAttempts > 0 ? round(($correctAttempts / $totalAttempts) * 100) : 0;
    
    $totalQuestions = Question::count();
    
    $uniqueSolved = UserProgress::where('user_id', $userId)
        ->where('is_correct', true)
        ->distinct('question_id')
        ->count('question_id');

    $solvedToday = UserProgress::where('user_id', $userId)
        ->where('is_correct', true)
        ->whereDate('created_at', today())
        ->distinct('question_id')
        ->count('question_id');

    // Calculate per-tense progress for each progress bar
    $lessons = Lesson::with('questions')->get()->map(function ($lesson) use ($userId) {
        $questionIds = $lesson->questions->pluck('id');
        $totalInLesson = $questionIds->count();
        $masteredCount = UserProgress::where('user_id', $userId)
            ->whereIn('question_id', $questionIds)
            ->where('is_correct', true)
            ->distinct('question_id')
            ->count('question_id');

        $percentage = $totalInLesson > 0 ? round(($masteredCount / $totalInLesson) * 100) : 0;

        return [
            'id' => $lesson->id,
            'title' => $lesson->title,
            'slug' => $lesson->slug,
            'description' => $lesson->description,
            'total_questions' => $totalInLesson,
            'mastered_count' => $masteredCount,
            'percentage' => $percentage,
        ];
    });

    $resumeLesson = $lessons->first(function ($lesson) {
        return $lesson['mastered_count'] < $lesson['total_questions'];
        }) ?? $lessons->first();

        return Inertia::render('Dashboard', [
            'stats' => [
                'totalAttempts' => $totalAttempts,
                'correctAttempts' => $uniqueSolved,
                'totalQuestions' => $totalQuestions,
                'solvedToday' => $solvedToday,
                'accuracy' => $accuracy,
            ],
            'lessons' => $lessons,
            'resumeSlug' => $resumeLesson ? $resumeLesson['slug']:null,
        ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/lessons', function () {
   return Inertia::render('Lessons', [
        'lessons' => Lesson::all(['id', 'title', 'slug', 'description']),
    ]);
})->name('lessons');

Route::get('/lesson/{slug}', function ($slug) {
    $lesson = Lesson::with(['questions' => function ($query) {
        $query->orderBy('id');
    }])->where('slug', $slug)->firstOrFail();

    $studyMaterial = \App\Models\StudyMaterial::where('lesson_id', $lesson->id)->first();

    $solvedIds = [];
    $initialIndex = 0;

    if (Auth::check()) {
        $questionIds = $lesson->questions->pluck('id');

        $solvedIds = UserProgress::where('user_id', Auth::id())
            ->whereIn('question_id', $questionIds)
            ->where('is_correct', true)
            ->pluck('question_id')
            ->toArray();

        $firstUnsolvedIndex = $lesson->questions->values()->search(function ($question) use ($solvedIds) {
            return ! in_array($question->id, $solvedIds);
        });

        $initialIndex = $firstUnsolvedIndex !== false ? $firstUnsolvedIndex : 0;
    }

    $questions = $lesson->questions->makeHidden(['correct_answer', 'explanation']);

    return Inertia::render('Lesson', [
        'lesson' => $lesson,
        'studyMaterial' => $studyMaterial,
        'questions' => $questions,
        'initialIndex' => $initialIndex,
        'solvedIds' => $solvedIds,
    ]);
})->name('lesson.show');

Route::post('/progress', function (Request $request) {
    $validated = $request->validate([
        'question_id' => 'required|exists:questions,id',
        'selected_answer' => 'required|string',
    ]);

    $question = Question::findOrFail($validated['question_id']);
    $isCorrect = $question->correct_answer === $validated['selected_answer'];

    // Only save the score if the student is logged in
    if (Auth::check()) {
        $progress = UserProgress::firstOrCreate([
            'user_id' => Auth::id(),
            'question_id' => $question->id,
        ], [
            'is_correct' => $isCorrect,
        ]);

        if (! $progress->is_correct && $isCorrect) {
            $progress->update([
                'is_correct' => true,
                'created_at' => now(),
            ]);
        }
    }

    return response()->json([
        'is_correct' => $isCorrect,
        'explanation' => $isCorrect ? $question->explanation : null,
        'message' => 'Progress saved successfully',
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
