from fastapi import FastAPI, UploadFile, File, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr
from typing import List, Optional
import uvicorn
import os
from datetime import timedelta
import traceback

from schemas import InvoiceDTO
from services.gemini_client import process_document_with_gemini  # Real Gemini integration
from services.normalization import normalize_invoice_data
# from services.mock_data import get_mock_invoice_data  # Mock data (disabled)
from database import engine, create_db_and_tables, get_session
from models import Invoice, LineItem, User
from sqlmodel import Session, select
from utils.auth import get_password_hash, verify_password, create_access_token, get_current_user, ACCESS_TOKEN_EXPIRE_MINUTES
from utils.email_utils import generate_verification_token, send_verification_email, verify_verification_token

# Auth Schemas
class UserRegister(BaseModel):
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class UserOut(BaseModel):
    email: str
    is_verified: bool
    is_admin: bool

app = FastAPI(title="Aurallon AI: Seductive Intelligence")

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

# Configure CORS
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175",
    "http://127.0.0.1:5176",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
# --- AUTH ENDPOINTS ---

@app.post("/register", response_model=UserOut)
async def register(user_data: UserRegister):
    """
    Public registration is disabled. Please contact cephas@aurallon.com for access.
    """
    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN, 
        detail="Public registration is disabled. Contact cephas@aurallon.com for enterprise access."
    )

@app.get("/verify-email")
async def verify_email(token: str):
    """
    Verify the user's account with the provided token.
    """
    email = verify_verification_token(token)
    if not email:
        raise HTTPException(status_code=400, detail="Invalid or expired token, sweetheart.")
    
    with Session(engine) as session:
        user = session.exec(select(User).where(User.email == email)).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found.")
        
        user.is_verified = True
        session.add(user)
        session.commit()
        
        return {"message": "Account successfully verified! You may now enter."}

@app.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    """
    Obtain a secure access token for authentication.
    """
    with Session(engine) as session:
        user = session.exec(select(User).where(User.email == form_data.username)).first()
        if not user or not verify_password(form_data.password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password, darling.",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
            
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user.email}, expires_delta=access_token_expires
        )
        return {"access_token": access_token, "token_type": "bearer"}

@app.get("/user/me", response_model=UserOut)
async def read_users_me(current_user: User = Depends(get_current_user)):
    """
    Retrieve information about the currently authenticated user.
    """
    return current_user

# --- PROTECTED INVOICE ENDPOINTS ---

@app.get("/")
def read_root():
    return {"message": "Invoice Processing API - Upload files to process through Gemini"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/upload", response_model=List[InvoiceDTO])
async def upload_invoices(
    files: List[UploadFile] = File(...),
    current_user: User = Depends(get_current_user)
):
    """
    Lightning-Fast Pipe: Upload → Parallel Gemini → Async Normalize → DB. ⚡🛡️🔐
    """
    import asyncio
    try:
        if not files:
            raise HTTPException(status_code=400, detail="No files provided")
        
        async def process_single_file(file: UploadFile):
            # Read file content
            file_content = await file.read()
            
            # Step 1: Process with Gemini API (Now Async ⚡)
            raw_gemini_json = await process_document_with_gemini(file_content, file.filename or "unknown")
            
            # Step 2: Normalize Gemini JSON to clean DTO
            normalized_invoice = normalize_invoice_data(raw_gemini_json, filename=file.filename)
            
            # Step 3: Persist to Database 💾 (Synchronous but encapsulated)
            with Session(engine) as session:
                db_invoice = Invoice(
                    invoice_date=normalized_invoice.invoice_date,
                    invoice_number=normalized_invoice.invoice_number,
                    total_cost=normalized_invoice.total_cost,
                    source_filename=normalized_invoice.source_filename,
                    buyer_name=normalized_invoice.buyer.name if normalized_invoice.buyer else "N/A",
                    buyer_address=normalized_invoice.buyer.address if normalized_invoice.buyer else None,
                    buyer_contact=normalized_invoice.buyer.contact if normalized_invoice.buyer else None,
                    seller_name=normalized_invoice.seller.name if normalized_invoice.seller else "N/A",
                    seller_address=normalized_invoice.seller.address if normalized_invoice.seller else None,
                    seller_contact=normalized_invoice.seller.contact if normalized_invoice.seller else None,
                    user_id=current_user.id
                )
                session.add(db_invoice)
                session.commit()
                session.refresh(db_invoice)
                
                # Add line items
                for item in normalized_invoice.products:
                    db_item = LineItem(
                        name=item.name,
                        cost=item.cost,
                        tax_rate=item.tax_rate,
                        tax_amount=item.tax_amount,
                        invoice_id=db_invoice.id
                    )
                    session.add(db_item)
                session.commit()
            
            return normalized_invoice

        # Lightning Parallel Execution ⚡🏎️💨
        tasks = [process_single_file(file) for file in files]
        results = await asyncio.gather(*tasks)
        
        return results
        
    except HTTPException:
        raise
    except Exception as e:
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")

@app.get("/history", response_model=List[InvoiceDTO])
async def get_history(current_user: User = Depends(get_current_user)):
    """
    Retrieve the user's personal document processing history.
    """
    try:
        with Session(engine) as session:
            # Filter by current_user.id 🔐
            db_invoices = session.exec(
                select(Invoice).where(Invoice.user_id == current_user.id)
            ).all()
            
            results = []
            for db_inv in db_invoices:
                results.append(InvoiceDTO(
                    invoice_date=db_inv.invoice_date,
                    total_cost=db_inv.total_cost,
                    source_filename=db_inv.source_filename,
                    buyer={
                        "name": db_inv.buyer_name,
                        "address": db_inv.buyer_address,
                        "contact": db_inv.buyer_contact
                    } if db_inv.buyer_name != "N/A" else None,
                    seller={
                        "name": db_inv.seller_name,
                        "address": db_inv.seller_address,
                        "contact": db_inv.seller_contact
                    } if db_inv.seller_name != "N/A" else None,
                    products=[
                        {"name": item.name, "cost": item.cost} 
                        for item in db_inv.products
                    ]
                ))
            return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"History retrieval error: {str(e)}")

@app.get("/admin/history", response_model=List[dict])
async def get_all_history(current_user: User = Depends(get_current_user)):
    """
    The Master Vault: Track all transactions across the platform. 🗝️🏛️
    """
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Access denied. Admins only, darling.")
    
    try:
        with Session(engine) as session:
            # Fetch all invoices and join with users to see WHO did it
            db_invoices = session.exec(select(Invoice)).all()
            
            results = []
            for db_inv in db_invoices:
                user_email = "Unknown"
                if db_inv.user_id:
                    user = session.get(User, db_inv.user_id)
                    user_email = user.email if user else "Unknown"

                results.append({
                    "id": db_inv.id,
                    "user_email": user_email,
                    "date": db_inv.invoice_date,
                    "total": db_inv.total_cost,
                    "filename": db_inv.source_filename,
                    "status": "Processed"
                })
            return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Admin retrieval error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"History retrieval error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8005)
