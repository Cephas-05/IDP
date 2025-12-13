from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import uvicorn

app = FastAPI()

# Configure CORS
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class InvoiceItem(BaseModel):
    description: str
    quantity: int
    price: float

class Invoice(BaseModel):
    invoice_number: str
    date: str
    vendor: str
    items: List[InvoiceItem]
    total: float

# Routes
@app.get("/")
def read_root():
    return {"message": "Hello from Monolithic Backend!"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/upload")
async def upload_files(files: List[UploadFile] = File(...)):
    try:
        print(f"Received {len(files)} files")
        invoices = []
        for i, file in enumerate(files):
            # Business Logic & Data Access mixed here (Simulated)
            sample_invoice = {
                "invoice_number": f"INV-2023-{100 + i}",
                "date": "2023-10-27",
                "vendor": "Acme Corp",
                "items": [
                    {"description": "Widget A", "quantity": 2, "price": 10.00},
                    {"description": "Service B", "quantity": 1, "price": 50.00}
                ],
                "total": 70.00,
                "filename": file.filename
            }
            invoices.append(sample_invoice)
        
        return {
            "status": "ok", 
            "message": f"Successfully uploaded {len(files)} files",
            "invoices": invoices
        }
    except Exception as e:
        return {"status": "not ok", "message": str(e)}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
