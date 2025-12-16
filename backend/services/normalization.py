"""
Normalization service - converts raw Gemini JSON to clean frontend DTOs.
"""
from datetime import datetime
from uuid import uuid4
from typing import Optional
from schemas import RawGeminiInvoice, InvoiceDTO, InvoiceLineItemDTO


def _safe_float(value: any, default: float = 0.0) -> float:
    """Safely convert value to float."""
    if value is None:
        return default
    if isinstance(value, (int, float)):
        return float(value)
    # Remove currency symbols, commas, etc.
    cleaned = str(value).replace(",", "").replace("₹", "").replace("$", "").replace("€", "").strip()
    try:
        return float(cleaned)
    except (ValueError, TypeError):
        return default


def _safe_int(value: any, default: int = 0) -> int:
    """Safely convert value to int."""
    if value is None:
        return default
    if isinstance(value, (int, float)):
        return int(value)
    try:
        return int(str(value).strip())
    except (ValueError, TypeError):
        return default


def _normalize_date(raw_date: Optional[str]) -> str:
    """Normalize date string to YYYY-MM-DD format."""
    if not raw_date:
        return datetime.utcnow().date().isoformat()
    
    # Try common date formats
    formats = [
        "%Y-%m-%d",
        "%d-%m-%Y",
        "%d/%m/%Y",
        "%m/%d/%Y",
        "%B %d, %Y",  # "April 9, 2025"
        "%b %d, %Y",
        "%d %B %Y",
    ]
    
    for fmt in formats:
        try:
            return datetime.strptime(raw_date, fmt).date().isoformat()
        except ValueError:
            continue
    
    # Fallback to today
    return datetime.utcnow().date().isoformat()


def normalize_gemini_invoice(raw_json: dict, filename: Optional[str] = None) -> InvoiceDTO:
    """
    Convert raw Gemini JSON to clean InvoiceDTO.
    
    Args:
        raw_json: Raw JSON dict from Gemini
        filename: Original uploaded filename
        
    Returns:
        Normalized InvoiceDTO ready for frontend
    """
    # Parse raw JSON into Pydantic model (handles field name variations)
    try:
        raw_invoice = RawGeminiInvoice.model_validate(raw_json)
    except Exception as e:
        # Fallback: create minimal invoice if parsing fails
        return InvoiceDTO(
            id=str(uuid4()),
            invoice_number=raw_json.get("Invoice Number") or "UNKNOWN",
            date=_normalize_date(raw_json.get("Date")),
            vendor=raw_json.get("Vendor Name") or "UNKNOWN",
            currency="USD",
            items=[],
            subtotal=0.0,
            tax=0.0,
            total=_safe_float(raw_json.get("Total Amount")),
            source_filename=filename,
        )
    
    # Normalize line items
    items: list[InvoiceLineItemDTO] = []
    if raw_invoice.Line_Items:
        for item in raw_invoice.Line_Items:
            quantity = _safe_int(item.Quantity, 0)
            unit_price = _safe_float(item.Price, 0.0)
            line_total = quantity * unit_price
            
            items.append(
                InvoiceLineItemDTO(
                    description=item.Description or "",
                    quantity=quantity,
                    unit_price=unit_price,
                    line_total=line_total,
                )
            )
    
    # Calculate totals
    subtotal = sum(item.line_total for item in items)
    total_amount = _safe_float(raw_invoice.Total_Amount, subtotal)
    tax = max(0.0, total_amount - subtotal)  # Tax = difference if total > subtotal
    
    return InvoiceDTO(
        id=str(uuid4()),
        invoice_number=raw_invoice.Invoice_Number or "UNKNOWN",
        date=_normalize_date(raw_invoice.Date),
        vendor=raw_invoice.Vendor_Name or "UNKNOWN",
        currency="USD",
        items=items,
        subtotal=subtotal,
        tax=tax,
        total=total_amount,
        source_filename=filename,
    )

