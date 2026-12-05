<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LibraryItem extends Model
{
    public const CATEGORIES = ['Akhlak', 'Ibadah', 'Keluarga', 'Hati & Jiwa', 'Ilmu', 'Lainnya'];

    protected $guarded = [];

    protected function casts(): array
    {
        return ['is_published' => 'boolean'];
    }
}
