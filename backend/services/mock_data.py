"""
Mock data service - returns sample invoice data for testing.
Replace this with actual Gemini API integration later.
"""


def get_mock_invoice_data(filename: str = "sample_invoice.png") -> dict:
    """
    Returns mock Gemini-formatted invoice JSON.
    This simulates what the Gemini API would return.
    
    Args:
        filename: Original uploaded filename (for logging/tracking)
        
    Returns:
        dict: Sample invoice data in Gemini JSON format
    """
    return {
        "Invoice Number": "INV-2023-001",
        "Date": "2023-12-15",
        "Vendor Name": "Tech Solutions Inc.",
        "Total Amount": 630.00,
        "Line Items": [
            {
                "Description": "Web Development Service",
                "Quantity": 1,
                "Price": 500.00
            },
            {
                "Description": "Hosting (1 Year)",
                "Quantity": 1,
                "Price": 100.00
            },
            {
                "Description": "Domain Registration",
                "Quantity": 2,
                "Price": 15.00
            }
        ]
    }
