<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\PasswordResetController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\SavedPostsController;
use App\Http\Controllers\SearchController;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use SebastianBergmann\CodeCoverage\Report\Html\Dashboard;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/posts', [PostController::class, 'index']);
Route::get('/search', [SearchController::class, 'search'])->name('search');

Route::resource('posts', PostController::class)->middleware(['auth', 'verified'])->only('create', 'edit', 'update', 'destroy');
Route::resource('posts', PostController::class)->except('create', 'edit', 'update', 'destroy');

Route::middleware('guest')->group(function () {
    Route::get('/register', [RegisterController::class, 'register'])->name('register');
    Route::post('/register', [RegisterController::class, 'store'])->name('register.store');
    Route::get('/login', [LoginController::class, 'login'])->name('login');
    Route::post('/login', [LoginController::class, 'authenticate'])->name('login.authenticate');
    Route::get('/forgot-password', [PasswordResetController::class, 'index'])->name('password.request');
    Route::post('/forgot-password', [PasswordResetController::class, 'sentLinkHandler'])->name('password.email');
    Route::get('/sent-link-info', [PasswordResetController::class, 'sentInfo'])->name('password.info');
    Route::get('/reset-password/{token}', [PasswordResetController::class, 'resetPassword'])->name('password.reset');
    Route::post('/reset-password', [PasswordResetController::class, 'resetPasswordHandler'])->name('password.update');
});


Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/dashboard/profile', [ProfileController::class, 'index'])->name('profile');
    Route::post('/dashboard/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::get('/dashboard/saved', [SavedPostsController::class, 'index'])->name('saved.index');
    Route::post('posts/{post}/toggle-save', [SavedPostsController::class, 'toggle'])->name('posts.toggleSave');
});

/* Verification */
Route::get('/email/verify', [RegisterController::class, 'verifyNotice'])->middleware('auth')->name('verification.notice');
Route::get('/email/verify/{id}/{hash}', [RegisterController::class, 'verificationHandler'])->middleware(['auth', 'signed'])->name('verification.verify');
Route::post('/email/verification-notification', [RegisterController::class, 'verifySend'])->middleware(['auth', 'throttle:6,1'])->name('verification.send');

Route::post('/logout', [LoginController::class, 'logout'])->name('logout');
