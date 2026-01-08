import requests
import json
import time
import subprocess
import sys
import os

def test_translation():
    url = "http://127.0.0.1:5000/translate"
    payload = {
        "name": "Ramu",
        "location": "Madurai",
        "category": "Water",
        "language": "tamil",
        "complaint": "Thanneer varavillai"  # "Water not coming"
    }
    
    print(f"Testing {url} with payload: {payload}")
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print("Response JSON:")
        print(json.dumps(response.json(), indent=2))
        
        if response.status_code == 200:
            data = response.json()
            if "formal_complaint" in data and "translated" in data:
                print("SUCCESS: Response structure is correct.")
            else:
                print("FAILURE: Missing keys in response.")
        else:
            print("FAILURE: Status code not 200.")
            
    except Exception as e:
        print(f"ERROR: {e}")

if __name__ == "__main__":
    # Start the server in a subprocess
    server_process = subprocess.Popen(
        [sys.executable, "app.py"],
        cwd=os.path.join(os.getcwd(), "backend"),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    
    print("Waiting for server to start...")
    time.sleep(5)  # Give Flask time to start
    
    try:
        test_translation()
    finally:
        print("Stopping server...")
        server_process.terminate()
        server_process.wait()
