import os
import glob
from dotenv import load_dotenv
import google.generativeai as genai
from PIL import Image

# Load environment variables
load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    print("Error: GEMINI_API_KEY not found in environment variables or .env file.")
    print("You can get a FREE API key from: https://aistudio.google.com/app/apikey")
    print("Please create a .env file with GEMINI_API_KEY=your_api_key_here")
    exit(1)

# Configure Gemini
genai.configure(api_key=API_KEY)

# Generation config
generation_config = {
  "temperature": 0.4,
  "top_p": 1,
  "top_k": 32,
  "max_output_tokens": 4096,
}

# Safety settings
safety_settings = [
  {
    "category": "HARM_CATEGORY_HARASSMENT",
    "threshold": "BLOCK_MEDIUM_AND_ABOVE"
  },
  {
    "category": "HARM_CATEGORY_HATE_SPEECH",
    "threshold": "BLOCK_MEDIUM_AND_ABOVE"
  },
  {
    "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
    "threshold": "BLOCK_MEDIUM_AND_ABOVE"
  },
  {
    "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
    "threshold": "BLOCK_MEDIUM_AND_ABOVE"
  },
]

model = genai.GenerativeModel(model_name="gemini-flash-latest",
                              generation_config=generation_config,
                              safety_settings=safety_settings)

def process_invoice(image_path):
    print(f"\n--- Processing: {image_path} ---")
    try:
        image = Image.open(image_path)
        
        prompt = """
        You are an expert invoice extractor. 
        Please analyze this invoice image and extract the following information in a structured JSON format:
        - Invoice Number
        - Date
        - Vendor Name
        - Total Amount
        - Line Items (Description, Quantity, Price)
        
        If any field is missing, use null.
        Return ONLY the JSON.
        """
        
        response = model.generate_content([prompt, image])
        try:
            print(response.text)
            return response.text
        except ValueError:
            print(f"No text returned. Finish Reason: {response.candidates[0].finish_reason}")
            print(f"Safety Ratings: {response.prompt_feedback}")
            return None
        
    except Exception as e:
        print(f"Error processing {image_path}: {e}")
        return None

def main():
    invoice_dir = "invoices"
    
    # Supported image extensions
    extensions = ['*.jpg', '*.jpeg', '*.png', '*.webp']
    image_files = []
    
    for ext in extensions:
        image_files.extend(glob.glob(os.path.join(invoice_dir, ext)))
        
    if not image_files:
        print(f"No images found in '{invoice_dir}' directory.")
        return

    print(f"Found {len(image_files)} images.")
    
    for image_file in image_files:
        process_invoice(image_file)

if __name__ == "__main__":
    main()