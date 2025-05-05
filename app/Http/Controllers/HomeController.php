<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $posts = Post::with('user')->latest()->take(6)->get();

        if ($user) {
            $savedPostsIds = $user->savedPosts()->pluck('post_id')->toArray();
            $posts->transform(function ($post) use ($savedPostsIds) {
                $post->is_saved = in_array($post->id, $savedPostsIds);
                return $post;
            });
        } else {
            $posts->each(function ($post) {
                $post->is_saved = false;
            });
        }


        return inertia('Home', ['posts' => $posts]);
    }
}
