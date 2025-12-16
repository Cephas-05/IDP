import os
import glob
import time
import concurrent.futures
from dotenv import load_dotenv
import google.generativeai as genai
from PIL import Image

# Load environment variables
load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    print("Error: GEMINI_API_KEY not found.")
    exit(1)

genai.configure(api_key=API_KEY)

generation_config = {
  "temperature": 0.4,
  "top_p": 1,
  "top_k": 32,
  "max_output_tokens": 4096,
}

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

def process_single_invoice(image_path):
    filename = os.path.basename(image_path)
    print(f"Starting: {filename}")
    start_time = time.time()
    
    try:
        image = Image.open(image_path)
        
        # Resize if too large to speed up upload/processing (optional optimization)
        # image.thumbnail((1024, 1024)) 

        prompt = """
        Extract ALL data from this invoice as JSON.
        Include: summary, line_items, other_details.
        """
        
        # Retry logic for rate limits
        max_retries = 3
        for attempt in range(max_retries):
            try:
                response = model.generate_content([prompt, image])
                end_time = time.time()
                duration = end_time - start_time
                return {
                    "filename": filename,
                    "status": "success",
                    "data": response.text,
                    "duration": duration
                }
            except Exception as e:
                if "429" in str(e):
                    print(f"Rate limit hit for {filename}. Retrying in 5s...")
                    time.sleep(5)
                    continue
                else:
                    raise e
                    
        return {"filename": filename, "status": "error", "error": "Max retries exceeded"}

    except Exception as e:
        return {"filename": filename, "status": "error", "error": str(e)}

def main():
    invoice_dir = "invoices"
    extensions = ['*.jpg', '*.jpeg', '*.png', '*.webp']
    image_files = []
    
    for ext in extensions:
        image_files.extend(glob.glob(os.path.join(invoice_dir, ext)))
        
    if not image_files:
        print("No images found.")
        return

    print(f"Found {len(image_files)} images. Processing in parallel...")
    
    start_total = time.time()
    
    # Use ThreadPoolExecutor for parallel execution
    # Adjust max_workers based on your rate limit (Free tier is restrictive)
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor:
        results = list(executor.map(process_single_invoice, image_files))

    end_total = time.time()
    
    print("\n" + "="*50)
    print("RESULTS")
    print("="*50)
    
    for res in results:
        print(f"\nFile: {res['filename']}")
        if res['status'] == 'success':
            print(f"Time: {res['duration']:.2f}s")
            # Print first 200 chars of data to keep output clean
            print(f"Data: {res['data'][:200]}...") 
        else:
            print(f"Status: FAILED - {res.get('error')}")

    print(f"\nTotal Execution Time: {end_total - start_total:.2f}s")

if __name__ == "__main__":
    main()
