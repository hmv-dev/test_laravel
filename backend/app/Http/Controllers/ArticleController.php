<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    public function index()
    {
        return response()->json(Article::withCount('comments')->orderBy('created_at', 'desc')->get());
    }

    public function show($id)
    {
        $article = Article::with('comments')->findOrFail($id);
        return response()->json($article);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $article = Article::create($validated);
        return response()->json($article, 201);
    }

    public function destroy($id)
    {
        $article = Article::findOrFail($id);
        $article->comments()->delete();
        $article->delete();
        
        return response()->json(['message' => 'Article deleted successfully'], 200);
    }
}