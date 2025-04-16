<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class PostController extends Controller
{
    use AuthorizesRequests;
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $posts = Post::with('user')->latest()->paginate(6);
        //
        return inertia('Home', ['posts' => $posts]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {

        return inertia('Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateData = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string|min:10'
        ]);

        $validateData['user_id'] = auth()->user()->id;
        Post::create($validateData);

        return redirect('/')->with(['message' => 'Post successfully created!', 'type' => 'success']);
    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        //
        return inertia('Show', [
            'post' => $post,
            'can' => [
                'update' => auth()->user()?->can('update', $post),
                'delete' => auth()->user()?->can('delete', $post),
            ],
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Post $post)
    {
        //Check if post owns the user
        $this->authorize('update', $post);

        return  inertia('Edit', ['post' => $post]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Post $post)
    {
        //Check if post owns the user
        $this->authorize('update', $post);


        $validateData = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string|min:10'
        ]);

        $post->update($validateData);

        return redirect('/')->with(['message' => 'Post successfully updated!', 'type' => 'success']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        //Check if post owns the user
        $this->authorize('delete', $post);

        $post->delete();

        return redirect('/')->with(['message' => 'You deleted the post successfully', 'type' => 'success']);
    }
}
