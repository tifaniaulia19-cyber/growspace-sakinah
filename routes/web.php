<?php

use App\Http\Controllers\Admin as A;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Peserta as P;
use App\Http\Controllers\Public\PageController;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\EnsureUserRole;
use Illuminate\Support\Facades\Route;

Route::middleware(HandleInertiaRequests::class)->group(function () {
    // ---------- Publik ----------
    Route::get('/', [PageController::class, 'home'])->name('home');
    Route::get('/dokumentasi', [PageController::class, 'documentation'])->name('docs');

    // ---------- Autentikasi ----------
    Route::middleware('guest')->group(function () {
        Route::get('/masuk', [AuthController::class, 'showLogin'])->name('login');
        Route::post('/masuk', [AuthController::class, 'login'])->name('login.store');
        Route::get('/daftar', [AuthController::class, 'showRegister'])->name('register');
        Route::post('/daftar', [AuthController::class, 'register'])->name('register.store');
    });

    Route::post('/keluar', [AuthController::class, 'logout'])->middleware('auth')->name('logout');

    Route::get('/dashboard', fn () => redirect()->route(
        auth()->user()->isAdmin() ? 'admin.dashboard' : 'peserta.dashboard'
    ))->middleware('auth')->name('dashboard');

    // ---------- Admin ----------
    Route::middleware(['auth', EnsureUserRole::class.':admin'])
        ->prefix('admin')->name('admin.')->group(function () {
            Route::get('/dashboard', [A\DashboardController::class, 'index'])->name('dashboard');

            Route::resource('kajian', A\KajianController::class)->except('show')->parameters(['kajian' => 'kajian']);
            Route::resource('pustaka', A\PustakaController::class)->except('show')->parameters(['pustaka' => 'pustaka']);

            Route::resource('asesmen', A\AssessmentController::class)->except('show')->parameters(['asesmen' => 'assessment']);
            Route::post('/asesmen/{assessment}/pertanyaan', [A\AssessmentController::class, 'storeQuestion'])->name('asesmen.pertanyaan.store');
            Route::delete('/pertanyaan/{question}', [A\AssessmentController::class, 'destroyQuestion'])->name('pertanyaan.destroy');

            Route::get('/peserta', [A\ParticipantController::class, 'index'])->name('peserta.index');
            Route::get('/peserta/{user}', [A\ParticipantController::class, 'show'])->name('peserta.show');
        });

    // ---------- Peserta ----------
    Route::middleware(['auth', EnsureUserRole::class.':peserta'])
        ->prefix('peserta')->name('peserta.')->group(function () {
            Route::get('/dashboard', [P\DashboardController::class, 'index'])->name('dashboard');

            Route::resource('jurnal', P\JurnalController::class)->except('show')->parameters(['jurnal' => 'jurnal']);

            Route::get('/asesmen', [P\AssessmentController::class, 'index'])->name('asesmen.index');
            Route::get('/asesmen/hasil/{result}', [P\AssessmentController::class, 'result'])->name('asesmen.hasil');
            Route::get('/asesmen/{assessment}', [P\AssessmentController::class, 'show'])->name('asesmen.show');
            Route::post('/asesmen/{assessment}', [P\AssessmentController::class, 'store'])->name('asesmen.store');

            Route::get('/pustaka', [P\PustakaController::class, 'index'])->name('pustaka.index');
            Route::get('/pustaka/{pustaka}', [P\PustakaController::class, 'show'])->name('pustaka.show');

            Route::get('/kajian', [P\KajianController::class, 'index'])->name('kajian.index');
            Route::post('/kajian/{kajian}/hadir', [P\KajianController::class, 'toggle'])->name('kajian.toggle');
        });
});
