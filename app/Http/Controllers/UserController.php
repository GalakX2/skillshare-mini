<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Skill;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth; // <--- Ligne ajoutée importante

class UserController extends Controller
{
    public function index(Request $request)
    {
        // Récupérer le terme de recherche
        $search = $request->input('search');

        $users = User::query()
            ->with('skillsOffered.skill')
            // On exclut l'utilisateur connecté de la liste via la Façade Auth
            ->where('id', '!=', Auth::id()) 
            ->when($search, function ($query, $search) {
                $query->whereHas('skillsOffered', function ($q) use ($search) {
                    $q->whereHas('skill', function ($sq) use ($search) {
                        $sq->where('label', 'like', "%{$search}%");
                    });
                });
            })
            ->get();

        return Inertia::render('Users/Index', [
            'users' => $users,
            'filters' => ['search' => $search],
            'skills' => Skill::all()
        ]);
    }
}