import sys
import os

# Add the current directory to sys.path to find the services
sys.path.append(os.path.join(os.getcwd(), "backend"))

from services.email_service import EmailParserService

# Mock SendGrid payload
async def test_email_parser_logic():
    # Verify file extension logic
    assert EmailParserService.is_valid_invoice_file("invoice.pdf") == True
    assert EmailParserService.is_valid_invoice_file("receipt.jpg") == True
    assert EmailParserService.is_valid_invoice_file("virus.exe") == False
    assert EmailParserService.is_valid_invoice_file("photo.webp") == True

    print("✅ EmailParserService logic verified.")

if __name__ == "__main__":
    import asyncio
    asyncio.run(test_email_parser_logic())
