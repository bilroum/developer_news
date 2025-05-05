<?php

namespace App\Models;

use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Post extends Model
{
    /** @use HasFactory<\Database\Factories\PostFactory> */
    use HasFactory;

    protected $fillable = [
        'title',
        'content',
        'tags',
        'slug',
        'user_id'
    ];

    /**
     * Automatically generate slug from title.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($post) {
            $post->slug = Str::slug($post->title);
        });
    }

    public function user():BelongsTo{
        return $this->belongsTo(User::class);
    }

    public function savedPosts()
    {
        return $this->belongsToMany(Post::class, 'post_user_saved')->withTimestamps();
    }
}
