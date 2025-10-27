<?php

namespace App\Http\Controllers;

use App\Models\MealPlan;
use App\Models\ShoppingList;

class ShoppingListController extends Controller
{
	public function generate($mealPlanId)
	{
		$mealPlan = MealPlan::with('recipes.ingredients')->findOrFail($mealPlanId);

		$items = [];

		foreach ($mealPlan->recipes as $recipe) {
			foreach ($recipe->ingredients as $ing) {
				$key = strtolower($ing->name . '_' . $ing->unit);

				if (!isset($items[$key])) {
					$items[$key] = [
						'item_name' => $ing->name,
						'total_quantity' => $ing->quantity,
						'unit' => $ing->unit
					];
				} else {
					$items[$key]['total_quantity'] += $ing->quantity;
				}
			}
		}

		foreach ($items as $item) {
			ShoppingList::updateOrCreate(
				['meal_plan_id' => $mealPlan->id, 'item_name' => $item['item_name']],
				['total_quantity' => $item['total_quantity'], 'unit' => $item['unit']]
			);
		}

		return response()->json(['message' => 'Shopping list generated successfully!']);
	}

	public function index($mealPlanId)
	{
		return ShoppingList::where('meal_plan_id', $mealPlanId)->get();
	}

	public function markPurchased($id)
	{
		$item = ShoppingList::findOrFail($id);
		$item->update(['purchased' => true]);
		return response()->json(['message' => 'Item marked as purchased']);
	}
}
