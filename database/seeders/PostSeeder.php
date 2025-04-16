<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class PostSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $testUser= User::where('email', 'test@test.com')->first();
        Post::factory()->count(2)->create(['user_id' =>$testUser->id]);
        
        Post::factory(30)->create();
    }
}
