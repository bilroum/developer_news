<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Support\Facades\Storage;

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
        return inertia('News', ['posts' => $posts]);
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
            'content' => 'required|string|min:10',
            'tags' => 'nullable|string',
            'image_url' => 'nullable|image|max:2048',
        ]);

        $validateData['user_id'] = auth()->user()->id;

        if ($request->hasFile('image_url')) {
            $path = $request->file('image_url')->store('post_images', 'public');
            $validateData['image_url'] = Storage::url($path);
        }
        Post::create($validateData);

        return redirect('/')->with(['message' => 'Post successfully created!', 'type' => 'success']);
    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        $post->load('user');

        $tags = collect(explode(',', $post->tags))->map(fn($tag) => trim($tag))->filter();

        $query = Post::query();

        if ($tags) {
            $query->where('id', '!=', $post->id)
                ->where(function ($q) use ($tags) {
                    foreach ($tags as $tag) {
                        $q->orWhereRaw('tags LIKE ?', ['%' . $tag . '%']);
                    }
                });
        }

        $relatedPosts = $query->limit(5)->get();

        //
        return inertia('Show', [
            'post' => $post,
            'relatedPosts' => $relatedPosts,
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
            'content' => 'required|string|min:10',
            'tags' => 'nullable|string',
            'image_url' => 'nullable|image|max:2048',

        ]);

        $post->title = $request->input('title');
        $post->content = $request->input('content');
        $post->tags = $request->input('tags');

        if ($request->hasFile('image_url')) {
            if ($post->image_url) {
                Storage::delete('/public/post_images/' . basename($post->image_url));
            }
            $path = $request->file('image_url')->store('post_images', 'public');
            $post->image_url = Storage::url($path);
        }

        $post->save();

        if ($request->input('from') === 'dashboard') {

            return redirect()->route('dashboard')->with(['message' => 'Post updated', 'type' => 'success']);
        }


        return redirect()->intended('/')->with(['message' => 'Post successfully updated!', 'type' => 'success']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        //Check if post owns the user
        $this->authorize('delete', $post);

        $post->delete();
        if (request()->query('from') === 'dashboard') {

            return redirect()->route('dashboard')->with(['message' => 'Post deleted', 'type' => 'success']);
        }
        return redirect('/')->with(['message' => 'You deleted the post successfully', 'type' => 'success']);
    }
}
