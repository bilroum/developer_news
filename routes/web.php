<?php

use App\Http\Controllers\LoginController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\RegisterController;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Illuminate\Support\Facades\Route;


Route::get('/', [PostController::class, 'index']);
Route::resource('posts', PostController::class)->middleware('auth')->only('create', 'edit', 'update', 'destroy');
// "/" and "/posts" point to the same method "index" for now
Route::resource('posts', PostController::class)->except('create', 'edit', 'update', 'destroy');

Route::middleware('guest')->group(function () {
    Route::get('/register', [RegisterController::class, 'register'])->name('register');
    Route::post('/register', [RegisterController::class, 'store'])->name('register.store');
    Route::get('/login', [LoginController::class, 'login'])->name('login');
    Route::post('/login', [LoginController::class, 'authenticate'])->name('login.authenticate');
});

Route::post('/logout', [LoginController::class, 'logout'])->name('logout');
