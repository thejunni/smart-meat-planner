<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MealPlan extends Model
{
	use HasFactory;

	protected $fillable = [
		'user_id',
		'name',
		'start_date',
		'end_date'
	];

	public function user()
	{
		return $this->belongsTo(User::class);
	}

	public function recipes()
	{
		return $this->belongsToMany(Recipe::class, 'meal_plan_recipes')
			->withPivot('scheduled_date')
			->withTimestamps();
	}

	public function shoppingList()
	{
		return $this->hasMany(ShoppingList::class);
	}
}
