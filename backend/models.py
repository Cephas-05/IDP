from datetime import datetime
from typing import List, Optional
from sqlmodel import Field, Relationship, SQLModel

class LineItem(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    cost: float
    tax_rate: float = Field(default=0.0)
    tax_amount: float = Field(default=0.0)
    invoice_id: Optional[int] = Field(default=None, foreign_key="invoice.id")
    invoice: "Invoice" = Relationship(back_populates="products")

class Invoice(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    invoice_date: str
    invoice_number: Optional[str] = None
    total_cost: float
    source_filename: Optional[str] = None
    
    # Internal Tracking (Required by existing DB schema)
    validation_status: str = Field(default="Processed")
    zoho_sync_status: str = Field(default="Not Required")
    
    # Flattened Buyer Details
    buyer_name: Optional[str] = "N/A"
    buyer_address: Optional[str] = None
    buyer_contact: Optional[str] = None
    
    # Flattened Seller Details
    seller_name: Optional[str] = "N/A"
    seller_address: Optional[str] = None
    seller_contact: Optional[str] = None
    
    # Ownership
    user_id: Optional[int] = Field(default=None, foreign_key="user.id")
    user: Optional["User"] = Relationship(back_populates="invoices")
    
    products: List[LineItem] = Relationship(back_populates="invoice")

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    is_verified: bool = Field(default=True)
    is_admin: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    invoices: List[Invoice] = Relationship(back_populates="user")
