from services.gemini_client import process_document_with_gemini
import json
import os

def check_raw_gemini():
    print("Checking Raw Gemini Output...")
    invoice_path = "../Demo/invoices/sample_invoice.png"
    
    with open(invoice_path, "rb") as f:
        content = f.read()
    
    raw_output = process_document_with_gemini(content, "sample_invoice.png")
    
    print("\n--- RAW GEMINI JSON ---")
    print(json.dumps(raw_output, indent=2))
    print("\n-----------------------")

if __name__ == "__main__":
    check_raw_gemini()
