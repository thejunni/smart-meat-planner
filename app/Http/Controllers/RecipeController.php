<?php

namespace App\Http\Controllers;

use App\Models\Recipe;
use App\Models\Ingredient;
use Illuminate\Http\Request;

class RecipeController extends Controller
{
	public function index()
	{
		return Recipe::with('ingredients')->get();
	}

	public function store(Request $request)
	{
		$validated = $request->validate([
			'title' => 'required|string',
			'description' => 'nullable|string',
			'instructions' => 'required|string',
			'ingredients' => 'required|array', // [{id, quantity}]
		]);

		$validated['user_id'] = null;

		$recipe = Recipe::create([
			'user_id' => auth()->id() ?? 1, // sementara default user 1
			'title' => $validated['title'],
			'description' => $validated['description'] ?? null,
			'instructions' => $validated['instructions'],
		]);

		$pivotData = [];
		foreach ($validated['ingredients'] as $ing) {
			$pivotData[$ing['id']] = ['quantity' => $ing['quantity']];
		}
		$recipe->ingredients()->sync($pivotData);

		return response()->json($recipe->load('ingredients'));
	}


	public function show($id)
	{
		return Recipe::with('ingredients')->findOrFail($id);
	}

	public function update(Request $request, $id)
	{
		$recipe = Recipe::findOrFail($id);
		$recipe->update($request->only('title', 'description', 'instructions'));
		return response()->json($recipe->load('ingredients'));
	}

	public function destroy($id)
	{
		Recipe::findOrFail($id)->delete();
		return response()->json(['message' => 'Recipe deleted']);
	}
}
