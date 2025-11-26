<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Gestion des compétences offertes
    Route::post('/profile/skills-offered', [App\Http\Controllers\UserSkillController::class, 'storeOffered'])->name('skills.offered.store');
    Route::delete('/profile/skills-offered/{id}', [App\Http\Controllers\UserSkillController::class, 'destroyOffered'])->name('skills.offered.destroy');

    // Gestion des compétences recherchées
    Route::post('/profile/skills-wanted', [App\Http\Controllers\UserSkillController::class, 'storeWanted'])->name('skills.wanted.store');
    Route::delete('/profile/skills-wanted/{id}', [App\Http\Controllers\UserSkillController::class, 'destroyWanted'])->name('skills.wanted.destroy');

    // Liste des utilisateurs
    Route::get('/users', [App\Http\Controllers\UserController::class, 'index'])->name('users.index');
});

require __DIR__ . '/auth.php';
