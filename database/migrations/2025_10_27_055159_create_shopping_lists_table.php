<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
	/**
	 * Run the migrations.
	 */
	public function up(): void
	{
		Schema::create('shopping_lists', function (Blueprint $table) {
			$table->id();
			$table->foreignId('meal_plan_id')->constrained()->cascadeOnDelete();
			$table->string('item_name');
			$table->decimal('total_quantity', 8, 2);
			$table->string('unit')->nullable();
			$table->boolean('purchased')->default(false);
			$table->timestamps();
		});
	}


	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		Schema::dropIfExists('shopping_lists');
	}
};
