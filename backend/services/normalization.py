"""
Normalization service - converts raw invoice data to clean DTOs.
"""
from schemas import InvoiceDTO, InvoiceLineItemDTO, PartyDetailsDTO

def normalize_invoice_data(raw_data: dict, filename: str = None) -> InvoiceDTO:
    """
    Convert raw Gemini JSON to InvoiceDTO.
    """
    products = []
    raw_products = raw_data.get("products", [])
    if raw_products:
        for item in raw_products:
            products.append(
                InvoiceLineItemDTO(
                    name=item.get("name", "Unknown"),
                    cost=float(item.get("cost", 0.0)) if item.get("cost") else 0.0
                )
            )

    buyer_data = raw_data.get("buyer_details", {})
    seller_data = raw_data.get("seller_details", {})

    return InvoiceDTO(
        invoice_date=raw_data.get("invoice_date", "Unknown"),
        buyer=PartyDetailsDTO(
            name=buyer_data.get("name", "N/A"),
            address=buyer_data.get("address"),
            contact=buyer_data.get("contact")
        ) if buyer_data else None,
        seller=PartyDetailsDTO(
            name=seller_name(seller_data),
            address=seller_data.get("address"),
            contact=seller_data.get("contact")
        ) if seller_data else None,
        products=products,
        total_cost=float(raw_data.get("total_cost", 0.0)) if raw_data.get("total_cost") else 0.0,
        source_filename=filename
    )

def seller_name(seller_data: dict) -> str:
    return seller_data.get("name", "N/A")

