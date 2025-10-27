<?php

namespace App\Http\Controllers;

use App\Models\MealPlan;
use App\Models\MealPlanRecipe;
use Illuminate\Http\Request;

class MealPlanController extends Controller
{
	public function index()
	{
		return MealPlan::with('recipes')->get();
	}

	public function store(Request $request)
	{
		$data = $request->validate([
			'name' => 'required|string',
			'start_date' => 'required|date',
			'end_date' => 'required|date|after_or_equal:start_date',
			'recipes' => 'nullable|array'
		]);

		$plan = MealPlan::create([
			'user_id' => 1,
			'name' => $data['name'],
			'start_date' => $data['start_date'],
			'end_date' => $data['end_date']
		]);

		if (!empty($data['recipes'])) {
			foreach ($data['recipes'] as $r) {
				MealPlanRecipe::create([
					'meal_plan_id' => $plan->id,
					'recipe_id' => $r['recipe_id'],
					'scheduled_date' => $r['scheduled_date']
				]);
			}
		}

		return response()->json($plan->load('recipes'));
	}

	public function show($id)
	{
		return MealPlan::with('recipes.ingredients')->findOrFail($id);
	}

	public function destroy($id)
	{
		MealPlan::findOrFail($id)->delete();
		return response()->json(['message' => 'Meal plan deleted']);
	}
}
