import os
import google.generativeai as genai
from PIL import Image
import json

# Manual configuration for testing
API_KEY = "AIzaSyCxYnLz5-tkgr92ydkz68LkKwF18kD2u8g"
genai.configure(api_key=API_KEY)

model = genai.GenerativeModel("gemini-flash-latest")

def test_extraction(image_path):
    print(f"Testing extraction for: {image_path}")
    try:
        image = Image.open(image_path)
        
        prompt = """
        Analyze this invoice image and extract data into the following JSON format.
        Be extremely precise. Do not use 'N/A' or 'Unknown' if you can find the data.
        If a field is truly missing, use null.
        
        {
          "invoice_number": "string",
          "date": "YYYY-MM-DD",
          "vendor_name": "string",
          "total_amount": number,
          "line_items": [
            {
              "description": "string",
              "quantity": number,
              "price": number
            }
          ]
        }
        
        Return ONLY valid JSON.
        """
        
        response = model.generate_content([prompt, image])
        text = response.text.strip()
        
        # Clean markdown backticks if present
        if text.startswith("```json"):
            text = text[7:]
        if text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
        
        data = json.loads(text.strip())
        print("SUCCESS! Extracted JSON:")
        print(json.dumps(data, indent=2))
        return data
    except Exception as e:
        print(f"FAILED! Error: {e}")
        return None

if __name__ == "__main__":
    test_extraction("invoices/sample_invoice.png")
