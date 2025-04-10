<?php

use App\Http\Controllers\PostController;
use Inertia\Inertia;
use Illuminate\Support\Facades\Route;


Route::get('/', [PostController::class, 'index']);
Route::resource('posts', PostController::class); // "/" and "/posts" point to the same method "index" for now
