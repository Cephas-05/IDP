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

import time

# ... (imports remain the same)

from google.api_core.exceptions import ResourceExhausted

# ... (imports)

def process_invoice(image_path):
    # print(f"\n--- Processing: {image_path} ---")
    start_time = time.time()
    try:
        image = Image.open(image_path)
        # Resize image to speed up processing (max 800x800)
        image.thumbnail((800, 800))
        
        prompt = """
        You are an expert invoice extractor. 
        Please analyze this invoice image and extract ONLY the following specific details.
        
        Return a structured JSON object containing:
        - "buyer_details" (Name, Address, Contact)
        - "seller_details" (Name, Address, Contact)
        - "invoice_date"
        - "products" (List of items with Name and Cost)
        - "total_cost"
        
        Do NOT extract other unnecessary text.
        Return ONLY the JSON.
        """
        
        # Retry logic for rate limits
        max_retries = 3
        
        for attempt in range(max_retries):
            try:
                response = model.generate_content([prompt, image])
                break # Success
            except ResourceExhausted as e:
                # print(f"Rate limit hit (Attempt {attempt+1}/{max_retries}). Waiting 60 seconds...")
                time.sleep(60)
                if attempt == max_retries - 1:
                    raise e
            except Exception as e:
                if "429" in str(e):
                    # print(f"Rate limit hit (Attempt {attempt+1}/{max_retries}). Waiting 60 seconds...")
                    time.sleep(60)
                else:
                    raise e

        end_time = time.time()
        duration = end_time - start_time
        
        try:
            print(response.text)
            # print(f"\n[Time taken: {duration:.2f} seconds]")
            return response.text
        except ValueError:
            # print(f"No text returned. Finish Reason: {response.candidates[0].finish_reason}")
            # print(f"Safety Ratings: {response.prompt_feedback}")
            # print(f"\n[Time taken: {duration:.2f} seconds]")
            return None
        
    except Exception as e:
        # print(f"Error processing {image_path}: {e}")
        return None

def main():
    invoice_dir = "invoices"
    
    # Supported image extensions
    extensions = ['*.jpg', '*.jpeg', '*.png', '*.webp']
    image_files = []
    
    for ext in extensions:
        image_files.extend(glob.glob(os.path.join(invoice_dir, ext)))
        
    if not image_files:
        # print(f"No images found in '{invoice_dir}' directory.")
        return

    # print(f"Found {len(image_files)} images.")
    
    for i, image_file in enumerate(image_files):
        process_invoice(image_file)
        # Removed mandatory delay for maximum speed
        # Note: This increases risk of hitting rate limits

if __name__ == "__main__":
    main()