<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Création des compétences par défaut
        $skills = ['PHP', 'JavaScript', 'Excel', 'Guitare', 'Symfony', 'Laravel', 'React', 'Docker'];

        foreach ($skills as $skillName) {
            \App\Models\Skill::create(['label' => $skillName]);
        }

        // Création d'un user de test (optionnel mais pratique)
        \App\Models\User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
    }
}
