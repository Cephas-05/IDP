from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import uvicorn

from schemas import InvoiceDTO
from services.gemini_client import process_document_with_gemini  # Real Gemini integration
# from services.mock_data import get_mock_invoice_data  # Mock data (disabled)
from services.normalization import normalize_invoice_data

app = FastAPI(title="Invoice Processing API")

# Configure CORS
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
@app.get("/")
def read_root():
    return {"message": "Invoice Processing API - Upload files to process through Gemini"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/upload", response_model=List[InvoiceDTO])
async def upload_files(files: List[UploadFile] = File(...)):
    """
    Secure pipeline: Upload → Gemini → Normalize → Return to Frontend
    
    Workflow:
    1. Accept uploaded files
    2. Send to Gemini API for processing (secure, backend-only)
    3. Parse Gemini JSON response
    4. Normalize to frontend-friendly DTOs
    5. Return clean JSON to frontend
    """
    try:
        if not files:
            raise HTTPException(status_code=400, detail="No files provided")
        
        invoices: List[InvoiceDTO] = []
        
        for file in files:
            # Read file content
            file_content = await file.read()
            
            # Step 1: Process with Gemini API
            raw_gemini_json = process_document_with_gemini(file_content, file.filename or "unknown")
            # raw_gemini_json = get_mock_invoice_data(file.filename or "unknown")  # Mock (disabled)
            
            # Step 2: Normalize Gemini JSON to clean DTO
            normalized_invoice = normalize_invoice_data(raw_gemini_json, filename=file.filename)
            
            invoices.append(normalized_invoice)
        
        return invoices
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8005)
