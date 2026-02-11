# RCS Analysis Backend

Backend FastAPI pour l'analyse des données RCS (Rich Communication Services) d'un call center.

## Installation

```bash
cd backend
pip install -r requirements.txt
```

## Lancement

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

- `GET /` - Info API
- `GET /api/health` - Health check
- `POST /api/upload` - Upload et analyse d'un fichier CSV/JSON

## Structure des données attendue

Le fichier CSV doit contenir les colonnes suivantes (adaptable) :

- `id_fiche` - Identifiant unique de la fiche
- `date_appel` - Date de l'appel
- `nb_tentatives` - Nombre de tentatives d'appel
- `rcs_sent` - RCS envoyé (boolean)
- `date_rcs` - Date d'envoi du RCS
- `activite_modifiee` - Activité modifiée après RCS (boolean)
- `rcs_complete` - Parcours RCS complété (boolean)
- `date_rappel` - Date du rappel
- `rappel_effectue` - Rappel effectué (boolean)

## Analyses effectuées

1. **Processus RCS** : Taux de complétion, fiches bloquées, temps moyen
2. **Messages bloquants** : RCS non envoyés, activités non modifiées, tentatives non réinitialisées
3. **Latence** : Délais entre RCS et rappel, distribution, anomalies
4. **Anomalies** : Détection automatique des problèmes dans le processus
