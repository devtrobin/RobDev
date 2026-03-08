# Commandes Docker

Ce projet utilise 2 fichiers compose :

- `docker-compose.dev.yml`
- `docker-compose.prod.yml`

Composes standalone par projet :

- `Base-Front-End/docker-compose.yml`
- `Base-Back-End/docker-compose.yml`
- `Base-Mail-Back-End/docker-compose.yml`

## Démarrer tout le projet

Mode développement :

```bash
docker compose -f docker-compose.dev.yml up --build
```

Mode production :

```bash
docker compose -f docker-compose.prod.yml up --build
```

En arrière-plan (dev) :

```bash
docker compose -f docker-compose.dev.yml up --build -d
```

## Démarrer un service spécifique

Dev :

```bash
docker compose -f docker-compose.dev.yml up --build frontend backend database
docker compose -f docker-compose.dev.yml up --build frontend mail-backend
```

Prod :

```bash
docker compose -f docker-compose.prod.yml up --build frontend backend database
docker compose -f docker-compose.prod.yml up --build frontend mail-backend
```

## Voir l'état des conteneurs

```bash
docker compose -f docker-compose.dev.yml ps
docker compose -f docker-compose.prod.yml ps
```

## Voir les logs

```bash
docker compose -f docker-compose.dev.yml logs -f
docker compose -f docker-compose.prod.yml logs -f
```

Service spécifique :

```bash
docker compose -f docker-compose.dev.yml logs -f backend
docker compose -f docker-compose.dev.yml logs -f frontend
docker compose -f docker-compose.dev.yml logs -f mail-backend
docker compose -f docker-compose.dev.yml logs -f database
```

## Rebuild des images

```bash
docker compose -f docker-compose.dev.yml build
docker compose -f docker-compose.prod.yml build
```

## Arrêter les services

```bash
docker compose -f docker-compose.dev.yml stop
docker compose -f docker-compose.prod.yml stop
```

Arrêter et supprimer les conteneurs/réseaux :

```bash
docker compose -f docker-compose.dev.yml down
docker compose -f docker-compose.prod.yml down
```

Arrêter et supprimer aussi les volumes (attention: supprime les données MongoDB) :

```bash
docker compose -f docker-compose.dev.yml down -v
docker compose -f docker-compose.prod.yml down -v
```

## Lancer un projet individuellement

Base-Front-End uniquement :

```bash
cd Base-Front-End
docker compose up --build
```

Base-Back-End uniquement (avec sa DB locale) :

```bash
cd Base-Back-End
docker compose up --build
```

Base-Mail-Back-End uniquement :

```bash
cd Base-Mail-Back-End
docker compose up --build
```
