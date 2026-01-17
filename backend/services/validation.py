"""
Verification & Business Rule Engine for IDP Processing. 🧪🛡️🗝️
"""
from typing import List, Tuple
from models import Invoice, LineItem

def validate_invoice_logic(invoice: Invoice, line_items: List[LineItem]) -> Tuple[bool, str]:
    """
    Perform surgical validation of invoice data against business rules.
    Returns (is_valid, remarks).
    """
    remarks = []

    # 1. GST Math Validation 🔢
    calculated_total_tax = sum(item.tax_amount for item in line_items)
    calculated_subtotal = sum(item.cost for item in line_items)
    
    # We allow a small tolerance for rounding errors
    if abs((calculated_subtotal + calculated_total_tax) - invoice.total_cost) > 0.1:
        remarks.append(f"Math Mismatch: Subtotal({calculated_subtotal}) + Tax({calculated_total_tax}) != Total({invoice.total_cost})")

    # 2. Mandatory Field Check 🛡️
    if not invoice.buyer_gstin:
        remarks.append("Missing Buyer GSTIN")
    if not invoice.seller_gstin:
        remarks.append("Missing Seller GSTIN")
    if not invoice.invoice_date or invoice.invoice_date == "Unknown":
        remarks.append("Invalid or Missing Invoice Date")

    # 3. GSTIN Sanity Check (Basic format) 🔍
    # Standard Indian GSTIN is 15 characters
    if invoice.buyer_gstin and len(invoice.buyer_gstin) != 15:
        remarks.append(f"Suspicious Buyer GSTIN: {invoice.buyer_gstin}")
    if invoice.seller_gstin and len(invoice.seller_gstin) != 15:
        remarks.append(f"Suspicious Seller GSTIN: {invoice.seller_gstin}")

    if not remarks:
        return True, "Validated: All business rules passed."
    
    return False, " | ".join(remarks)

def check_for_duplicates(invoice, existing_invoices: List[Invoice]) -> Tuple[bool, str]:
    """
    Detect duplicate invoices for the same vendor and invoice number.
    Supports both Invoice model and InvoiceDTO.
    """
    # Normalize seller name access for DTO or Model
    new_seller = getattr(invoice, 'seller_name', None)
    if new_seller is None and hasattr(invoice, 'seller') and invoice.seller:
        new_seller = invoice.seller.name

    for entry in existing_invoices:
        if (entry.seller_name == new_seller and 
            entry.invoice_number == invoice.invoice_number and
            invoice.invoice_number is not None):
            return True, f"Duplicate detected: Invoice {invoice.invoice_number} already exists for this vendor (ID {entry.id})"
            
    return False, "No duplicates found."
