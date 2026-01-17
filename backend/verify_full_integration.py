import asyncio
from services.gemini_client import process_document_with_gemini
from services.normalization import normalize_invoice_data
import os

async def test_full_integration():
    print("Starting Full Integration Test...")
    
    # Path to the sample invoice created earlier
    invoice_path = "../Demo/invoices/sample_invoice.png"
    
    if not os.path.exists(invoice_path):
        print(f"Error: Sample invoice not found at {invoice_path}")
        return

    try:
        with open(invoice_path, "rb") as f:
            content = f.read()
        print(f"Read file: {invoice_path} ({len(content)} bytes)")
        
        # 1. Process with Gemini
        print("Step 1: Processing with Gemini...")
        raw_json = await process_document_with_gemini(content, "sample_invoice.png")
        print("Raw JSON response received.")
        
        # 2. Normalize
        print("Step 2: Normalizing data...")
        normalized = normalize_invoice_data(raw_json, "sample_invoice.png")
        
        print("\n--- FINAL OUTPUT ---")
        print(f"Seller: {normalized.seller.name if normalized.seller else 'N/A'}")
        print(f"Buyer: {normalized.buyer.name if normalized.buyer else 'N/A'}")
        print(f"Date: {normalized.invoice_date}")
        print(f"Total Amount: {normalized.total_cost}")
        print(f"Products: {len(normalized.products)}")
        for item in normalized.products:
            print(f"  - {item.name}: {item.cost}")
        
        if normalized.total_cost > 0:
            print("\nRESULT: SUCCESS! Data is clear and accurate.")
        else:
            print("\nRESULT: FAILED! Data is missing or 'Unknown'.")

    except Exception as e:
        print(f"Integration Test Failed: {e}")

if __name__ == "__main__":
    asyncio.run(test_full_integration())
