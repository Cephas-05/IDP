# Gemini Integration Guide

## Current Setup

The pipeline is now set up with **mock Gemini responses**. When you provide your actual Gemini JSON sample, follow these steps:

## Workflow

```
Upload File → Backend receives → Gemini API (secure) → Parse JSON → Normalize → Return to Frontend
```

## How to Add Your Gemini JSON Sample

### Step 1: Update `services/gemini_client.py`

Replace the `process_document_with_gemini()` function with your actual Gemini API call:

```python
import google.generativeai as genai
import os

def process_document_with_gemini(file_content: bytes, filename: str) -> Dict[str, Any]:
    # Configure Gemini API key (keep in environment variable!)
    genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
    
    # Use Gemini Vision API for image/document processing
    model = genai.GenerativeModel('gemini-pro-vision')
    
    response = model.generate_content([
        "Extract invoice data and return JSON with: Invoice Number, Date, Vendor Name, Total Amount, Line Items (Description, Quantity, Price)",
        {"mime_type": "image/png", "data": file_content}  # Adjust mime_type as needed
    ])
    
    # Parse JSON response
    import json
    return json.loads(response.text)
```

### Step 2: Update Schema if Needed

If your Gemini JSON structure differs from the sample format, update `schemas.py`:

```python
class RawGeminiInvoice(BaseModel):
    # Add/remove fields to match your Gemini output
    Invoice_Number: Optional[str] = Field(None, alias="Invoice Number")
    Date: Optional[str] = None
    # ... etc
```

The normalization service (`services/normalization.py`) will automatically handle variations.

### Step 3: Set Environment Variable

```bash
# Windows PowerShell
$env:GEMINI_API_KEY="your-api-key-here"

# Or add to .env file (use python-dotenv)
```

## Security Features

✅ **API Key Protection**: Gemini API key stays in backend environment variables, never exposed to frontend  
✅ **CORS Protection**: Only allowed origins can access the API  
✅ **Data Validation**: Pydantic schemas validate all data before processing  
✅ **Error Handling**: Graceful fallbacks if Gemini returns unexpected formats  

## Testing

1. **Test with mock data** (current):
   ```bash
   curl -F files=@test.txt http://localhost:8001/upload
   ```

2. **Test with real Gemini** (after integration):
   - Upload a file through the frontend UI
   - Check backend logs for Gemini API calls
   - Verify normalized output in frontend

## Frontend Format

The frontend receives clean `InvoiceDTO` objects:

```json
{
  "id": "uuid",
  "invoice_number": "INV-2023-001",
  "date": "2023-12-15",
  "vendor": "Tech Solutions Inc.",
  "currency": "USD",
  "items": [
    {
      "description": "Web Development Service",
      "quantity": 1,
      "unit_price": 500.0,
      "line_total": 500.0
    }
  ],
  "subtotal": 630.0,
  "tax": 0.0,
  "total": 630.0,
  "source_filename": "test.txt"
}
```

## Next Steps

1. Provide your Gemini JSON sample format
2. I'll update the schema to match exactly
3. Replace mock function with real Gemini API call
4. Test end-to-end pipeline


