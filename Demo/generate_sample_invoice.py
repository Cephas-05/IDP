from PIL import Image, ImageDraw, ImageFont
import os

def create_sample_invoice():
    # Create a white image
    width = 800
    height = 1000
    image = Image.new('RGB', (width, height), 'white')
    draw = ImageDraw.Draw(image)

    # Load a font (using default if specific one not found)
    try:
        # Try to load a standard font
        font_large = ImageFont.truetype("Arial.ttf", 40)
        font_medium = ImageFont.truetype("Arial.ttf", 24)
        font_small = ImageFont.truetype("Arial.ttf", 16)
    except IOError:
        font_large = ImageFont.load_default()
        font_medium = ImageFont.load_default()
        font_small = ImageFont.load_default()

    # Draw Invoice Header
    draw.text((50, 50), "INVOICE", fill="black", font=font_large)
    draw.text((50, 100), "Tech Solutions Inc.", fill="black", font=font_medium)
    draw.text((50, 130), "123 Tech Park, Silicon Valley, CA", fill="black", font=font_small)

    # Draw Invoice Details
    draw.text((550, 50), "Invoice #: INV-2023-001", fill="black", font=font_medium)
    draw.text((550, 80), "Date: 2023-12-15", fill="black", font=font_medium)

    # Draw Bill To
    draw.text((50, 200), "Bill To:", fill="black", font=font_medium)
    draw.text((50, 230), "John Doe", fill="black", font=font_medium)
    draw.text((50, 260), "456 User Lane, Example City", fill="black", font=font_small)

    # Draw Line Items Header
    draw.line((50, 320, 750, 320), fill="black", width=2)
    draw.text((50, 330), "Description", fill="black", font=font_medium)
    draw.text((450, 330), "Qty", fill="black", font=font_medium)
    draw.text((550, 330), "Price", fill="black", font=font_medium)
    draw.text((650, 330), "Total", fill="black", font=font_medium)
    draw.line((50, 360, 750, 360), fill="black", width=2)

    # Draw Items
    y = 380
    items = [
        ("Web Development Service", "1", "$500.00", "$500.00"),
        ("Hosting (1 Year)", "1", "$100.00", "$100.00"),
        ("Domain Registration", "2", "$15.00", "$30.00")
    ]

    for desc, qty, price, total in items:
        draw.text((50, y), desc, fill="black", font=font_small)
        draw.text((450, y), qty, fill="black", font=font_small)
        draw.text((550, y), price, fill="black", font=font_small)
        draw.text((650, y), total, fill="black", font=font_small)
        y += 40

    # Draw Total
    draw.line((50, y+20, 750, y+20), fill="black", width=2)
    draw.text((550, y+40), "Total:", fill="black", font=font_medium)
    draw.text((650, y+40), "$630.00", fill="black", font=font_medium)

    # Save
    output_dir = "invoices"
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, "sample_invoice.png")
    image.save(output_path)
    print(f"Sample invoice created at: {output_path}")

if __name__ == "__main__":
    create_sample_invoice()
