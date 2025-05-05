<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class SavedPostsController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $savedPosts = $user->savedPosts()->latest()->paginate(6);

        return inertia('Dashboard/savedPosts', ['posts' => $savedPosts]);
    }

    public function toggle(Post $post)
    {
        $user = auth()->user();

        if ($user->savedPosts()->where('post_id', $post->id)->exists()) {
            $user->savedPosts()->detach($post->id);
            return back()->with(['message' => 'Post unsaved.', 'type' => 'success']);
        } else {
            $user->savedPosts()->attach($post->id);
        }

        return back()->with(['message' => 'Post saved.', 'type' => 'success']);
    }
}
