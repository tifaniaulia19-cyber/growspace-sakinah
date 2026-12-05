<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudySession extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'is_online' => 'boolean',
            'is_published' => 'boolean',
        ];
    }

    public function attendees()
    {
        return $this->belongsToMany(User::class, 'study_attendances')->withTimestamps();
    }

    protected function serializeDate(\DateTimeInterface $date): string
    {
        return $date->format('Y-m-d\TH:i:s');
    }
}
