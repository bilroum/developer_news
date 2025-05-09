<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        $posts = Post::where('user_id', $user->id)->latest()->paginate(5)->through(function ($post) use ($user) {
            return [
                'id' => $post->id,
                'title' => $post->title,
                'content' => $post->content,
                'can' => [
                    'update' => $user->can('update', $post),
                    'delete' => $user->can('delete', $post),
                ],
            ];
        });



        return inertia('Dashboard/index', ['posts'=> $posts, 'user' => $user]);
    }
}
