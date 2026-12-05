<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Assessment extends Model
{
    public const OPTIONS = [1 => 'Tidak pernah', 2 => 'Jarang', 3 => 'Sering', 4 => 'Selalu'];

    protected $guarded = [];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }

    public function questions()
    {
        return $this->hasMany(AssessmentQuestion::class)->orderBy('sort')->orderBy('id');
    }

    public function results()
    {
        return $this->hasMany(AssessmentResult::class);
    }
}
