<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserSkillWanted extends Model
{
    protected $fillable = ['user_id', 'skill_id'];
    protected $with = ['skill'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function skill()
    {
        return $this->belongsTo(Skill::class);
    }
}
