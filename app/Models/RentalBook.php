<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class RentalBook extends Model
{
    protected $fillable = ['title', 'author', 'category', 'description', 'cover', 'stock', 'price_per_week', 'is_active'];

    protected $casts = [
        'is_active' => 'boolean',
        'stock' => 'integer',
        'price_per_week' => 'integer',
    ];

    protected $appends = ['cover_url'];

    public function rentals()
    {
        return $this->hasMany(BookRental::class);
    }

    public function getCoverUrlAttribute(): ?string
    {
        return $this->cover ? Storage::disk('public')->url($this->cover) : null;
    }
}
