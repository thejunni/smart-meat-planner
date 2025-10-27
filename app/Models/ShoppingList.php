<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ShoppingList extends Model
{
	use HasFactory;

	protected $fillable = [
		'meal_plan_id',
		'item_name',
		'total_quantity',
		'unit',
		'purchased'
	];

	public function mealPlan()
	{
		return $this->belongsTo(MealPlan::class);
	}
}
