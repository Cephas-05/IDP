"""
Gemini API client - handles secure communication with Gemini.
In production, replace mock with actual Gemini API calls.
"""
import os
import json
from typing import Dict, Any


def process_document_with_gemini(file_content: bytes, filename: str) -> Dict[str, Any]:
    """
    Process uploaded document through Gemini API.
    
    Args:
        file_content: Raw file bytes
        filename: Original filename
        
    Returns:
        Raw JSON dict from Gemini
        
    TODO: Replace this mock with actual Gemini API call:
        - Use Google Generative AI SDK
        - Send file_content to Gemini Vision API
        - Parse JSON response
        - Keep API key in environment variable (never expose to frontend)
    """
    # MOCK: For now, return sample Gemini JSON structure
    # Replace this entire function with real Gemini API integration
    
    # Example: Real implementation would look like:
    # import google.generativeai as genai
    # genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
    # model = genai.GenerativeModel('gemini-pro-vision')
    # response = model.generate_content([
    #     "Extract invoice data and return JSON with Invoice Number, Date, Vendor Name, Total Amount, Line Items (Description, Quantity, Price)",
    #     {"mime_type": "image/png", "data": file_content}
    # ])
    # return json.loads(response.text)
    
    # Mock response matching your sample JSON format
    mock_responses = [
        {
            "Invoice Number": "INV-2023-001",
            "Date": "2023-12-15",
            "Vendor Name": "Tech Solutions Inc.",
            "Total Amount": 630.00,
            "Line Items": [
                {"Description": "Web Development Service", "Quantity": 1, "Price": 500.00},
                {"Description": "Hosting (1 Year)", "Quantity": 1, "Price": 100.00},
                {"Description": "Domain Registration", "Quantity": 2, "Price": 15.00},
            ],
        },
        {
            "Invoice Number": "987654321",
            "Date": "April 9, 2025",
            "Vendor Name": "APPLE STORE, GRAFTON STREET",
            "Total Amount": 3442.77,
            "Line Items": [
                {
                    "Description": "Macbook Pro 14 inch (M2 Pro, 2023) Apple M2 Pro chip with 12-core CPU and 14-core GPU 16GB Unified Memory 1TB SSD Storage",
                    "Quantity": 1,
                    "Price": 2799.00,
                }
            ],
        },
    ]
    
    # Simple rotation for demo - replace with real Gemini call
    import hashlib
    idx = int(hashlib.md5(filename.encode()).hexdigest(), 16) % len(mock_responses)
    return mock_responses[idx]

