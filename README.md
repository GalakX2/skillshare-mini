# SkillShare Mini - Plateforme d'échange de compétences

Application web réalisée dans le cadre du projet FOAD. Elle permet aux utilisateurs de proposer des compétences à enseigner et de rechercher des compétences à apprendre.

Ajout de compétence dans la rubrique Profil.
Visibilité des compétences des autres utilisateurs dans l'onglet Communauté.

**Technologies :** Laravel 10, React (Inertia.js), Docker, MySQL.

## 📋 Prérequis

- Docker et Docker Compose installés sur la machine.

## 🚀 Installation et Démarrage

Suivez ces étapes pour lancer le projet en local ou sur un VPS.

### 1. Récupération du projet
Clonez le dépôt Git :
```bash
git clone git@github.com:GalakX2/skillshare-mini.git
cd skillshare-mini
```

### 2. Configuration
Copiez le fichier d'environnement et ajustez les ports si nécessaire :
code
```bash
cp .env.example .env
```
Note : Assurez-vous que DB_HOST est défini sur database dans le fichier .env.

### 3. Lancement avec Docker
Cette commande construit les conteneurs (PHP/Apache, MySQL) et lance l'application :

```bash
docker compose up -d --build
```
### 4. Initialisation de la base de données
Une fois les conteneurs lancés, exécutez ces commandes pour créer les tables et insérer les données de test :

```bash
# Générer la clé de l'application
docker compose exec app php artisan key:generate

# Créer les tables (Migrations)
docker compose exec app php artisan migrate --force

# Ajouter les données de test (Utilisateurs et Compétences par défaut)
docker compose exec app php artisan db:seed --force
```

## 🌍 Accès à l'application

Une fois lancé, le projet est accessible aux adresses suivantes :

- **Application Web** : [http://151.80.144.159:8085](http://151.80.144.159:8085)
- **PhpMyAdmin (BDD)** : [http://151.80.144.159:8086](http://151.80.144.159:8086)

*(Remplacez l'IP par `localhost` si vous testez en local).*

## ✨ Fonctionnalités implémentées

### 1. Authentification
- Inscription, Connexion, Édition du profil.

### 2. Gestion des compétences
- Ajout de compétences "Je peux enseigner".
- Ajout de compétences "Je veux apprendre".

### 3. Communauté
- Liste des autres utilisateurs.
- Moteur de recherche pour trouver un formateur (ex: "Qui enseigne le PHP ?").

### 4. Technique
- Architecture Docker (Image Custom PHP 8.2 + Apache).
- Déploiement automatisé via Docker Compose.