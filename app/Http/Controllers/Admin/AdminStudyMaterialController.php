<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lesson;
use App\Models\StudyMaterial;
use Illuminate\Http\Request;

class AdminStudyMaterialController extends Controller
{
    public function upsert(Request $request, Lesson $lesson)
    {
        $validated = $request->validate([
            'grammar_rules' => 'required|string|max:2000',
            'time_markers' => 'required|array|min:1',
            'time_markers.*' => 'required|string|max:100',
        ]);

        StudyMaterial::updateOrCreate(
            ['lesson_id' => $lesson->id],
            [
                'grammar_rules' => $validated['grammar_rules'],
                'time_markers' => array_values(array_filter(array_map('trim', $validated['time_markers']))),
            ]
        );

        return redirect()->back()->with('success', 'Study material saved successfully.');
    }

    public function destroy(Lesson $lesson)
    {
        StudyMaterial::where('lesson_id', $lesson->id)->delete();

        return redirect()->back()->with('success', 'Study material deleted.');
    }
}