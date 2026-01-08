import requests
import json

try:
    response = requests.post(
        'http://127.0.0.1:5000/translate',
        headers={'Content-Type': 'application/json'},
        json={
            "name": "Test User",
            "location": "Chennai",
            "category": "Water",
            "language": "Tamil",
            "complaint": "Thanneer Engey"
        }
    )
    print(f"Status Code: {response.status_code}")
    print("Response JSON:")
    print(json.dumps(response.json(), indent=2))
except Exception as e:
    print(f"Test Failed: {e}")
