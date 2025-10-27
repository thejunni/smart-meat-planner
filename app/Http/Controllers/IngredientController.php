<?php

namespace App\Http\Controllers;

use App\Models\Ingredient;
use Illuminate\Http\Request;

class IngredientController extends Controller
{
	public function index()
	{
		return response()->json(Ingredient::all());
	}

	public function store(Request $request)
	{
		$validated = $request->validate([
			'name' => 'required|string|unique:ingredients,name',
			'unit' => 'nullable|string',
			'price' => 'nullable|numeric',
		]);

		$ingredient = Ingredient::create($validated);
		return response()->json($ingredient);
	}

	public function destroy(Ingredient $ingredient)
	{
		$ingredient->delete();
		return response()->json(['message' => 'Ingredient deleted']);
	}
}
