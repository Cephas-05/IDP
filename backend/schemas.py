"""
Schemas for invoice data.
"""
from typing import List, Optional
from pydantic import BaseModel

class PartyDetailsDTO(BaseModel):
    name: Optional[str] = "N/A"
    address: Optional[str] = None
    contact: Optional[str] = None

class InvoiceLineItemDTO(BaseModel):
    name: str  # Changed from description
    cost: float # Changed from price

class InvoiceDTO(BaseModel):
    invoice_date: str
    buyer: Optional[PartyDetailsDTO] = None
    seller: Optional[PartyDetailsDTO] = None
    products: List[InvoiceLineItemDTO]
    total_cost: float
    source_filename: Optional[str] = None

