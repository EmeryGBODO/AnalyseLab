# Guide de démarrage rapide

## 1. Installation

```bash
cd backend
pip install -r requirements.txt
```

## 2. Lancer le serveur

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Le serveur sera accessible sur `http://localhost:8000`

## 3. Tester l'API

### Option A : Via le navigateur
Ouvrez `http://localhost:8000/docs` pour accéder à la documentation interactive Swagger

### Option B : Via le script de test
```bash
python test_api.py
```

### Option C : Via curl
```bash
curl -X POST "http://localhost:8000/api/upload" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@sample-rcs-data.csv"
```

## 4. Intégration avec le frontend

Le frontend React doit pointer vers `http://localhost:8000` pour les appels API.

Modifier `src/services/api.ts` pour ajouter :
```typescript
const BACKEND_URL = 'http://localhost:8000';

async uploadToBackend(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch(`${BACKEND_URL}/api/upload`, {
    method: 'POST',
    body: formData,
  });
  
  return response.json();
}
```

## Structure des données CSV

Colonnes attendues :
- `id_fiche` : ID unique de la fiche
- `date_appel` : Date/heure de l'appel
- `nb_tentatives` : Nombre de tentatives
- `rcs_sent` : RCS envoyé (True/False)
- `date_rcs` : Date/heure d'envoi RCS
- `activite_modifiee` : Activité modifiée (True/False)
- `rcs_complete` : Parcours complété (True/False)
- `date_rappel` : Date/heure du rappel
- `rappel_effectue` : Rappel effectué (True/False)

Voir `sample-rcs-data.csv` pour un exemple.
