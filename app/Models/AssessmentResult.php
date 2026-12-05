<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AssessmentResult extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return ['answers' => 'array'];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function assessment()
    {
        return $this->belongsTo(Assessment::class);
    }

    public function getPercentAttribute(): int
    {
        return $this->max_score > 0 ? (int) round($this->score / $this->max_score * 100) : 0;
    }

    public function getCategoryAttribute(): string
    {
        $p = $this->percent;

        return $p >= 75 ? 'Terjaga' : ($p >= 50 ? 'Sedang bertumbuh' : 'Perlu dirawat');
    }

    public function getAdviceAttribute(): string
    {
        return match ($this->category) {
            'Terjaga' => 'Kebiasaanmu sudah cukup terjaga. Pertahankan, dan tuliskan di jurnal apa yang paling membantumu.',
            'Sedang bertumbuh' => 'Kamu sedang di jalur yang baik. Pilih satu kebiasaan kecil untuk dikuatkan minggu ini, lalu catat perkembangannya di jurnal.',
            default => 'Beberapa area butuh perhatian lebih lembut. Mulai dari langkah yang paling ringan, dan jangan ragu berbicara dengan orang yang kamu percaya atau tenaga profesional bila terasa berat.',
        };
    }

    protected $appends = ['percent', 'category', 'advice'];

    protected function serializeDate(\DateTimeInterface $date): string
    {
        return $date->format('Y-m-d\TH:i:s');
    }
}
