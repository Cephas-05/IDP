from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
from PIL import Image
import io
import json
from invoice_extractor import extract_invoice_data

app = FastAPI()

@app.post("/extract")
async def extract_invoice(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
        
        result_json_str = extract_invoice_data(image)
        
        if result_json_str:
            # Clean up the markdown code blocks if present
            clean_json = result_json_str.replace("```json", "").replace("```", "").strip()
            data = json.loads(clean_json)
            return JSONResponse(content=data)
        else:
            return JSONResponse(content={"error": "Failed to extract data"}, status_code=500)
            
    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=500)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
