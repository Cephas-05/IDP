import os
import glob
import time
from dotenv import load_dotenv
import google.generativeai as genai
from PIL import Image

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel(model_name="gemini-flash-latest")

def process_invoice(image_path):
    print(f"\n--- Processing: {image_path} ---")
    image = Image.open(image_path)
    
    prompt = """
    Extract ONLY:
    - "buyer_details" (Name, Address, Contact)
    - "seller_details" (Name, Address, Contact)
    - "invoice_date"
    - "products" (List of items with Name and Cost)
    - "total_cost"
    
    Return ONLY JSON.
    """
    
    # Simple retry
    for i in range(3):
        try:
            response = model.generate_content([prompt, image])
            print(response.text)
            return
        except Exception as e:
            print(f"Attempt {i+1} failed: {e}")
            time.sleep(5)

# Process only the sample invoice
process_invoice("invoices/sample_invoice.png")
