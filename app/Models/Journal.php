<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Journal extends Model
{
    public const MOODS = [
        'tenang' => 'Tenang',
        'syukur' => 'Bersyukur',
        'semangat' => 'Semangat',
        'lelah' => 'Lelah',
        'cemas' => 'Cemas',
        'sedih' => 'Sedih',
    ];

    protected $guarded = [];

    protected function casts(): array
    {
        return ['entry_date' => 'date'];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getMoodLabelAttribute(): ?string
    {
        return self::MOODS[$this->mood] ?? null;
    }

    protected $appends = ['mood_label'];

    protected function serializeDate(\DateTimeInterface $date): string
    {
        return $date->format('Y-m-d\TH:i:s');
    }
}
