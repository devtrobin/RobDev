# Quick Start

## 1) Prérequis

- Docker Desktop installé et démarré
- `docker` et `docker compose` disponibles

Vérifier :

```bash
docker --version
docker compose version
```

## 2) Récupération du projet

```bash
git clone <URL_DU_REPO>
cd RobDev
```

Variables Docker partagées :
- les variables communes sont centralisées dans `.env.docker.shared`
- chaque service garde ses variables spécifiques dans son propre `.env`

Tu as aussi un `docker-compose.yml` dans chaque projet pour un lancement indépendant :
- `Base-Front-End/docker-compose.yml`
- `Base-Back-End/docker-compose.yml`
- `Base-Mail-Back-End/docker-compose.yml`

## 3) Démarrer le projet complet

Démarrer Docker :

```bash
open -a Docker
```

Depuis la racine (mode développement) :

```bash
docker compose -f docker-compose.dev.yml up --build
```

Mode production :

```bash
docker compose -f docker-compose.prod.yml up --build
```

En arrière-plan :

```bash
docker compose -f docker-compose.dev.yml up --build -d
```

## 4) Vérifier que tout tourne

```bash
docker compose -f docker-compose.dev.yml ps
```

API :

- `http://localhost:3000/api/v1/health`
- `http://localhost:3000/docs`
- `http://localhost:3001/api/v1/health` (Mail API)
- `http://localhost:3001/docs` (Swagger Mail API)
- `http://localhost:5173` (Front-End Vite dev)

En profil `prod`, l'API Mail n'est pas exposée sur l'hôte. Elle est accessible uniquement par les autres services Docker.
Le front-end prod est exposé sur `http://localhost:8080`.

## 5) Appeler l'API Mail (clé obligatoire)

La route d'envoi d'email exige toujours l'en-tête `x-api-key` (dev et prod).

La clé attendue est la valeur `MAIL_API_KEY` du fichier `Base-Mail-Back-End/.env`.

Exemple :

```bash
curl -X POST http://localhost:3001/api/v1/mails/send \
  -H "Content-Type: application/json" \
  -H "x-api-key: change-this-api-key" \
  -d '{"to":"test@example.com","subject":"Hello","text":"Test mail"}'
```

## 6) Arrêter le projet

```bash
docker compose -f docker-compose.dev.yml down
```

Supprimer aussi les volumes (efface les données Mongo) :

```bash
docker compose -f docker-compose.dev.yml down -v
```

## 7) Images Docker (description succincte)

- `backend` : image Node.js (depuis `Base-Back-End/Dockerfile`) pour l'API principale (présente dans les fichiers dev/prod).
- `frontend` : image React + Vite (dev) ou Nginx statique (prod) depuis `Base-Front-End/Dockerfile`.
- `mail-backend` : backend dédié aux emails (envoi SMTP), présent en dev/prod.
- `smtp` : optionnel (commenté dans les compose), serveur SMTP de test local.
- `database` : image MongoDB construite depuis `DataBase/Dockerfile`, utilisée par les deux modes.
