<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        $keywords = strtolower($request->input('keywords'));

        $query = Post::query();

        if ($keywords) {
            $query->where(
                function ($q) use ($keywords) {
                    $q->whereRaw('LOWER(title) LIKE ?', ['%' . $keywords . '%'])
                        ->orWhereRaw('LOWER(content) LIKE ?', ['%' . $keywords . '%']);                }
            );
        }



        $results = $query->paginate(6);

        return inertia('SearchResults', ['posts' => $results, 'keyword' => $keywords]);
    }
}
