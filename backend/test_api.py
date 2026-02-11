"""
Script de test pour l'API RCS
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health check endpoint"""
    response = requests.get(f"{BASE_URL}/api/health")
    print("Health Check:", response.json())
    return response.status_code == 200

def test_upload():
    """Test file upload and analysis"""
    with open("sample-rcs-data.csv", "rb") as f:
        files = {"file": ("sample-rcs-data.csv", f, "text/csv")}
        response = requests.post(f"{BASE_URL}/api/upload", files=files)
    
    if response.status_code == 200:
        result = response.json()
        print("\n=== RÉSULTATS D'ANALYSE ===\n")
        print(json.dumps(result, indent=2, ensure_ascii=False))
        return True
    else:
        print(f"Erreur: {response.status_code}")
        print(response.text)
        return False

if __name__ == "__main__":
    print("Test de l'API RCS Analysis\n")
    
    if test_health():
        print("✓ Health check OK\n")
    else:
        print("✗ Health check failed\n")
    
    if test_upload():
        print("\n✓ Upload et analyse OK")
    else:
        print("\n✗ Upload et analyse failed")
