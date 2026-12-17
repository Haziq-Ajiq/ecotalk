<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Lesson;

class QuestionSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Past Tense Question
        $pastLesson = Lesson::updateOrCreate(
            ['slug' => 'past'], // This matches the URL on your homepage
            [
                'title' => 'Past Tense',
                'description' => 'Learn how to talk about environmental actions that happened in the past.'
            ]
        );

        $pastLesson->studyMaterial()->updateOrCreate(
            ['lesson_id' => $pastLesson->id],
            [
                'grammar_rules' => 'Use the past tense to describe actions that have already been completed. For regular verbs, add -ed to the end.',
                'time_markers' => ['Yesterday', 'Last week', 'In 2020', 'A long time ago'] // Passed as a normal array!
            ]
        );

        $pastLesson->questions()->updateOrCreate(
            ['sentence' => 'Yesterday, the family _____ their old plastic bottles at the recycling center.'],
            [
                'options' => ['A. recycle', 'B. recycled', 'C. will recycle'], // Passed as a normal array!
                'correct_answer' => 'B. recycled',
                'explanation' => 'Correct! "Yesterday" is a time marker for the past tense, so we use the -ed verb form.',
            ]
        );

        // 2. Present Tense Question
        $presentLesson = Lesson::updateOrCreate(
            ['slug' => 'present'],
            [
                'title' => 'Present Tense',
                'description' => 'Learn how to describe current environmental habits and routines.'
            ]
        );

        $presentLesson->studyMaterial()->updateOrCreate(
            ['lesson_id' => $presentLesson->id],
            [
                'grammar_rules' => 'Use the present simple tense for habits, routines, or facts. Add -s or -es for he/she/it subjects.',
                'time_markers' => ['Every day', 'Usually', 'Often', 'Currently']
            ]
        );

        $presentLesson->questions()->updateOrCreate(
            ['sentence' => 'Every day, the students _____ empty cans into the correct bins.'],
            [
                'options' => ['A. throw', 'B. threw', 'C. will throw'],
                'correct_answer' => 'A. throw',
                'explanation' => 'Correct! "Every day" indicates a current habit, requiring the present tense.',
            ]
        );

        // 3. Future Tense Question
        $futureLesson = Lesson::updateOrCreate(
            ['slug' => 'future'],
            [
                'title' => 'Future Tense',
                'description' => 'Learn how to discuss upcoming environmental projects and future actions.'
            ]
        );

        $futureLesson->studyMaterial()->updateOrCreate(
            ['lesson_id' => $futureLesson->id],
            [
                'grammar_rules' => 'Use the future tense to describe actions that have not happened yet. Use "will" followed by the base form of the verb.',
                'time_markers' => ['Next year', 'Tomorrow', 'In the future', 'Soon']
            ]
        );

        $futureLesson->questions()->updateOrCreate(
            ['sentence' => 'Next year, the university _____ transparent solar panels on the library roof.'],
            [
                'options' => ['A. install', 'B. installed', 'C. will install'],
                'correct_answer' => 'C. will install',
                'explanation' => 'Correct! "Next year" is a time marker for the future, so we use "will" + the base verb.',
            ]
        );
    }
}