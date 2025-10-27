<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\IngredientController;
use App\Http\Controllers\RecipeController;
use App\Http\Controllers\MealPlanController;
use App\Http\Controllers\ShoppingListController;

// API Resources
Route::apiResource('recipes', RecipeController::class);
Route::apiResource('meal-plans', MealPlanController::class);
Route::apiResource('ingredients', IngredientController::class);

// Custom shopping list routes
Route::get('shopping-lists/{mealPlanId}', [ShoppingListController::class, 'index']);
Route::post('shopping-lists/{mealPlanId}/generate', [ShoppingListController::class, 'generate']);
Route::patch('shopping-lists/{id}/purchased', [ShoppingListController::class, 'markPurchased']);
