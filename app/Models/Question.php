<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    protected $fillable = [
        'lesson_id', 
        'sentence', 
        'options', 
        'correct_answer', 
        'explanation',
        ];

    // This automatically converts the JSON from the database into a PHP array, 
    // replacing the manual json_decode() used earlier.
    protected $casts = [
        'options' => 'array',
    ];

    public function lesson()
    {
        return $this->belongsTo(Lesson::class);
    }

    public function progress()
    {
        return $this->hasMany(UserProgress::class);
    }
}
