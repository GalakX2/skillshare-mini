<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserSkillOffered extends Model
{
    protected $fillable = ['user_id', 'skill_id'];

    // Pour charger automatiquement le détail de la compétence quand on récupère cette ligne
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
