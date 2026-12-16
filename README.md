# SmartStage

## Présentation du projet

SmartStage est une application web Full Stack dédiée à la consultation et à la gestion des offres de stage.

L'application permet aux utilisateurs de consulter les offres disponibles, de rechercher un stage par titre, de filtrer les résultats par ville et de consulter les détails de chaque offre.

Elle permet également d'ajouter, de modifier et de supprimer des offres. Les données sont stockées dans une base de données MySQL et gérées à travers une API REST développée avec NestJS et Prisma.

## Réalisé par

- **Nom et prénom :** Kaoutar Baalla
- **Établissement :** École Supérieure de Technologie de Béni Mellal
- **Formation :** Bachelor 2IADS
- **Module :** M117 – Architecture Web pour IA
- **Année universitaire :** 2026–2027

## Technologies utilisées

### Frontend
- React
- Vite
- Tailwind CSS v4
- JavaScript

### Backend
- NestJS 11
- Node.js 22
- Prisma 6
- TypeScript
- pnpm 10

### Base de données
- MySQL
- XAMPP
- phpMyAdmin

## Fonctionnalités principales

- Affichage de la liste des offres de stage.
- Recherche d'une offre par titre.
- Filtrage des offres par ville.
- Réinitialisation des filtres.
- Consultation des détails d'une offre.
- Ajout d'une nouvelle offre.
- Modification d'une offre existante.
- Suppression d'une offre avec confirmation.
- Enregistrement des données dans MySQL.
- Gestion des erreurs et des identifiants inexistants.

## Architecture du projet

L'application suit une architecture Full Stack organisée en plusieurs couches :

**React → NestJS Controller → NestJS Service → Prisma → MySQL**

- **React :** affiche l'interface utilisateur et communique avec le backend.
- **Controller :** reçoit les requêtes HTTP et définit les routes de l'API.
- **Service :** contient la logique de gestion des offres.
- **Prisma :** assure la communication entre NestJS et la base de données.
- **MySQL :** stocke les offres de stage.

## Structure du projet

```text
SmartStage/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── prisma/
│   │   ├── stages/
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   └── architecture.png
│
├── .env.example
├── .gitignore
└── README.md
```

## Prérequis

Avant de lancer le projet, il faut installer :

- Node.js 22 LTS
- pnpm 10
- XAMPP
- MySQL
- Un navigateur web

## Installation et configuration

### 1. Cloner le projet

```bash
git clone https://github.com/kokita-4/SmartStage.git
cd SmartStage
```

### 2. Préparer la base de données

1. Lancer Apache et MySQL depuis XAMPP.
2. Ouvrir phpMyAdmin.
3. Créer une base de données nommée `smartstage`.

### 3. Configurer le backend

Accéder au dossier backend :

```bash
cd backend
```

Installer les dépendances :

```bash
pnpm install
```

Créer un fichier `.env` et ajouter la chaîne de connexion MySQL :

```env
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
```

Générer le client Prisma :

```bash
pnpm exec prisma generate
```

Synchroniser le modèle Prisma avec la base de données selon la configuration du projet :

```bash
pnpm exec prisma db push
```

Lancer le serveur NestJS :

```bash
pnpm run start:dev
```

Le backend sera accessible à l'adresse :

`http://localhost:3000`

### 4. Configurer le frontend

Ouvrir un deuxième terminal et accéder au dossier frontend :

```bash
cd frontend
```

Installer les dépendances :

```bash
pnpm install
```

Lancer l'application React :

```bash
pnpm run dev
```

Le frontend sera accessible à l'adresse :

`http://localhost:5173`

## API REST

| Méthode | Route | Description |
|---|---|---|
| GET | `/stages` | Afficher toutes les offres |
| GET | `/stages/:id` | Consulter une offre par ID |
| GET | `/stages/ville/:ville` | Filtrer les offres par ville |
| POST | `/stages` | Ajouter une offre |
| PATCH | `/stages/:id` | Modifier une offre |
| DELETE | `/stages/:id` | Supprimer une offre |

## Captures d'écran

Les captures d'écran de l'application sont disponibles dans le dossier `docs/screenshots/`.

## Auteur

**Kaoutar Baalla**

École Supérieure de Technologie de Béni Mellal  
Bachelor 2IADS – Année universitaire 2026–2027
