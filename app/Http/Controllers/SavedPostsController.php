<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SavedPostsController extends Controller
{
    public function saved()
    {
        return inertia('Dashboard/savedPosts');
    }
}
