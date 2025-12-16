"""
Schemas for Gemini input (raw JSON) and frontend output (normalized DTOs).
"""
from typing import List, Optional
from pydantic import BaseModel, Field


# Raw Gemini JSON schema (what Gemini returns)
class RawGeminiLineItem(BaseModel):
    Description: Optional[str] = None
    Quantity: Optional[int] = None
    Price: Optional[float] = None


class RawGeminiInvoice(BaseModel):
    """Raw JSON structure from Gemini - flexible to handle variations."""
    Invoice_Number: Optional[str] = Field(None, alias="Invoice Number")
    Date: Optional[str] = None
    Vendor_Name: Optional[str] = Field(None, alias="Vendor Name")
    Total_Amount: Optional[float] = Field(None, alias="Total Amount")
    Line_Items: Optional[List[RawGeminiLineItem]] = Field(None, alias="Line Items")
    
    class Config:
        populate_by_name = True  # Allow both "Invoice Number" and "Invoice_Number"


# Normalized frontend-friendly DTOs
class InvoiceLineItemDTO(BaseModel):
    description: str
    quantity: int = Field(ge=0)
    unit_price: float = Field(ge=0)
    line_total: float = Field(ge=0)


class InvoiceDTO(BaseModel):
    """Clean, frontend-ready invoice structure."""
    id: str
    invoice_number: str
    date: str
    vendor: str
    currency: str = "USD"
    items: List[InvoiceLineItemDTO]
    subtotal: float = Field(ge=0)
    tax: float = Field(ge=0, default=0.0)
    total: float = Field(ge=0)
    source_filename: Optional[str] = None

