<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\UserSkillOffered;
use App\Models\UserSkillWanted;
use Illuminate\Support\Facades\Auth;

class UserSkillController extends Controller
{
    // Ajouter une compétence "Je peux enseigner"
    public function storeOffered(Request $request)
    {
        $request->validate(['skill_id' => 'required|exists:skills,id']);

        // On évite les doublons
        UserSkillOffered::firstOrCreate([
            'user_id' => Auth::id(),
            'skill_id' => $request->skill_id
        ]);

        return back();
    }

    // Supprimer une compétence "Je peux enseigner"
    public function destroyOffered($id)
    {
        $skillEntry = UserSkillOffered::where('id', $id)->where('user_id', Auth::id())->first();
        
        if ($skillEntry) {
            $skillEntry->delete();
        }

        return back();
    }

    // Ajouter une compétence "Je veux apprendre"
    public function storeWanted(Request $request)
    {
        $request->validate(['skill_id' => 'required|exists:skills,id']);

        UserSkillWanted::firstOrCreate([
            'user_id' => Auth::id(),
            'skill_id' => $request->skill_id
        ]);

        return back();
    }

    // Supprimer une compétence "Je veux apprendre"
    public function destroyWanted($id)
    {
        $skillEntry = UserSkillWanted::where('id', $id)->where('user_id', Auth::id())->first();
        
        if ($skillEntry) {
            $skillEntry->delete();
        }

        return back();
    }
}