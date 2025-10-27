<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
	/**
	 * Jalankan seeder untuk membuat user demo.
	 */
	public function run(): void
	{
		// Cek apakah sudah ada user id=1
		if (!User::where('email', 'admin@example.com')->exists()) {
			User::create([
				'name' => 'Admin Demo',
				'email' => 'admin@example.com',
				'password' => Hash::make('password'), // password default
			]);
		}
	}
}
