import os
import io
from dotenv import load_dotenv
import google.generativeai as genai
from PIL import Image

# 1. Load setup
print("--- Starting Gemini Verification ---")
load_dotenv()
API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    print("[ERROR] No API Key found in .env")
    exit(1)
else:
    print(f"[OK] Found API Key: {API_KEY[:5]}...{API_KEY[-4:]}")

# 2. Configure
try:
    genai.configure(api_key=API_KEY)
    
    print("Listing available models to find a working one...")
    chosen_model = None
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"Found model: {m.name}")
            if 'flash' in m.name and '1.5' in m.name:
                chosen_model = m.name
            elif not chosen_model and 'gemini' in m.name:
                chosen_model = m.name
    
    if not chosen_model:
        chosen_model = "models/gemini-pro"
        print("No specific model found, trying default: models/gemini-pro")
    
    print(f"Testing model: {chosen_model}")
    model = genai.GenerativeModel(chosen_model)
    resp = model.generate_content("Hello")
    print(f"[OK] Text Generation Success! Response: {resp.text}")
    print(f"[OK] Model configured: {chosen_model}")

except Exception as e:
    print(f"[ERROR] Configuration/Text Gen Failed: {e}")
    exit(1)


# 3. Test Image Path (User's uploaded image)
IMAGE_PATH = r"C:/Users/cepha/.gemini/antigravity/brain/9e0832bb-990d-4780-a5e0-a597d221323d/uploaded_image_1_1765889246336.png"

if not os.path.exists(IMAGE_PATH):
    print(f"[ERROR] Image not found at: {IMAGE_PATH}")
    # Try one level up if relative path issue
    exit(1)

print(f"loading image from {IMAGE_PATH}")
try:
    image = Image.open(IMAGE_PATH)
    print("[OK] Image loaded successfully")
except Exception as e:
    print(f"[ERROR] Image load failed: {e}")
    exit(1)

# 4. Run Inference
prompt = """
You are an expert invoice extractor. 
Please analyze this invoice image and extract the following information in a structured JSON format:

{
  "buyer_details": {
    "Name": "buyer name",
    "Address": "buyer address",
    "Contact": "phone/email"
  },
  "seller_details": {
    "Name": "seller/vendor name",
    "Address": "seller address",
    "Contact": "phone/email"
  },
  "invoice_date": "date as shown on invoice",
  "products": [
    {
      "Name": "product/service description",
      "Cost": cost_value
    }
  ],
  "total_cost": total_amount
}

If any field is missing, use null.
Return ONLY valid JSON, no additional text.
"""

print("\n--- Sending to Gemini... ---")
try:
    response = model.generate_content([prompt, image])
    print("\n[OK] Response Received!")
    print("\nRAW TEXT RESPONSE:")
    print("--------------------------------------------------")
    print(response.text)
    print("--------------------------------------------------")
    
    # Validation check
    import json
    text = response.text.strip()
    if text.startswith("```json"): text = text[7:]
    if text.startswith("```"): text = text[3:]
    if text.endswith("```"): text = text[:-3]
    
    data = json.loads(text.strip())
    print("\n[OK] JSON Parsing Successful!")
    print(json.dumps(data, indent=2))
    
except Exception as e:
    print(f"\n[ERROR] Execution Failed: {e}")
    if 'response' in locals() and hasattr(response, 'prompt_feedback'):
        print(f"Feedback: {response.prompt_feedback}")
