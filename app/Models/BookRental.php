<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class BookRental extends Model
{
    public const PENDING = 'pending_payment';
    public const AWAITING = 'awaiting_verification';
    public const ACTIVE = 'active';
    public const RETURNED = 'returned';
    public const CANCELLED = 'cancelled';

    // Status yang masih memakai stok / belum selesai
    public const OPEN = [self::PENDING, self::AWAITING, self::ACTIVE];

    protected $fillable = [
        'user_id', 'rental_book_id', 'weeks', 'total_price', 'status', 'payment_method',
        'payment_proof', 'admin_note', 'expires_at', 'paid_at', 'start_date', 'due_date', 'returned_at',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'paid_at' => 'datetime',
        'returned_at' => 'datetime',
        'start_date' => 'date:Y-m-d',
        'due_date' => 'date:Y-m-d',
    ];

    protected $hidden = ['payment_proof'];
    protected $appends = ['has_proof'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function book()
    {
        return $this->belongsTo(RentalBook::class, 'rental_book_id');
    }

    public function getHasProofAttribute(): bool
    {
        return (bool) $this->payment_proof;
    }

    // Kembalikan 1 stok buku
    public function releaseStock(): void
    {
        RentalBook::whereKey($this->rental_book_id)->increment('stock');
    }

    // Batalkan otomatis pesanan yang belum dibayar dan sudah lewat batas waktu
    public static function expireUnpaid(): void
    {
        $ids = static::where('status', self::PENDING)
            ->where('expires_at', '<', now())
            ->pluck('id');

        foreach ($ids as $id) {
            DB::transaction(function () use ($id) {
                $r = static::lockForUpdate()->find($id);
                if ($r && $r->status === self::PENDING) {
                    $r->update([
                        'status' => self::CANCELLED,
                        'admin_note' => 'Dibatalkan otomatis: pembayaran melewati batas waktu.',
                    ]);
                    $r->releaseStock();
                }
            });
        }
    }
}
