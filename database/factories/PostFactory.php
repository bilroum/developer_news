<?php

namespace Database\Factories;

use App\Models\Post;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Post>
 */
class PostFactory extends Factory
{
    protected $model = Post::class;
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $this->faker->sentence,  // Generates a random title
            'content' => $this->faker->paragraph,  // Generates a random content
            'tags' => $this->faker->words(3, true),  // Generates random tags (space-separated)
            'slug' => Str::slug($this->faker->sentence),  // Automatically generates a slug
        ];
    }
}
