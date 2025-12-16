import requests

url = "http://localhost:8000/extract"
files = {'file': open('invoices/sample_invoice.png', 'rb')}

try:
    response = requests.post(url, files=files)
    print(response.status_code)
    print(response.json())
except Exception as e:
    print(f"Error: {e}")
