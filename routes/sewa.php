<?php

use App\Http\Controllers\Admin\RentalBookController;
use App\Http\Controllers\Admin\RentalController;
use App\Http\Controllers\Peserta\SewaController;
use App\Http\Controllers\PublicPustakaController;
use Illuminate\Support\Facades\Route;

// PUBLIK (tanpa login)
Route::get('/pustaka-sakinah', [PublicPustakaController::class, 'index']);
Route::get('/pustaka-sakinah/data', [PublicPustakaController::class, 'data']);

// Pemeriksaan admin langsung di sini, jadi tidak perlu mendaftarkan alias middleware baru
$admin = function ($request, $next) {
    abort_unless($request->user()?->role === 'admin', 403);

    return $next($request);
};

Route::middleware('auth')->group(function () use ($admin) {
    Route::get('/sewa/bukti/{rental}', [SewaController::class, 'bukti']);

    // ADMIN
    Route::middleware($admin)->prefix('admin')->group(function () {
        Route::get('/buku', [RentalBookController::class, 'index']);
        Route::get('/buku/tambah', [RentalBookController::class, 'create']);
        Route::post('/buku', [RentalBookController::class, 'store']);
        Route::get('/buku/{buku}/ubah', [RentalBookController::class, 'edit']);
        Route::put('/buku/{buku}', [RentalBookController::class, 'update']);
        Route::delete('/buku/{buku}', [RentalBookController::class, 'destroy']);

        Route::get('/penyewaan', [RentalController::class, 'index']);
        Route::post('/penyewaan/{rental}/verifikasi', [RentalController::class, 'verifikasi']);
        Route::post('/penyewaan/{rental}/tolak', [RentalController::class, 'tolak']);
        Route::post('/penyewaan/{rental}/kembali', [RentalController::class, 'kembali']);
        Route::post('/penyewaan/{rental}/batalkan', [RentalController::class, 'batalkan']);
    });

    // PESERTA
    Route::prefix('peserta/sewa')->group(function () {
        Route::get('/', [SewaController::class, 'katalog']);
        Route::get('/riwayat', [SewaController::class, 'riwayat']);
        Route::get('/buku/{buku}', [SewaController::class, 'show']);
        Route::post('/buku/{buku}', [SewaController::class, 'store']);
        Route::get('/pesanan/{rental}', [SewaController::class, 'pesanan']);
        Route::post('/pesanan/{rental}/bayar', [SewaController::class, 'bayar']);
        Route::post('/pesanan/{rental}/batal', [SewaController::class, 'batal']);
    });
});
