<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    protected $fillable = ['title', 'slug', 'description'];

    public function questions()
    {
        return $this->hasMany(Question::class);
    }

    public function studyMaterial()
    {
        return $this->hasOne(StudyMaterial::class);
    }
}
