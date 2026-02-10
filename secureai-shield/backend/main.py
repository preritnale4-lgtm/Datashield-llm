"""
SecureAI Shield – FastAPI Backend
All API endpoints for PII scanning, masking, training simulation,
inference firewall, and log retrieval.
"""

import random
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional

from privacy_engine import detect_pii, mask_pii
from logger import log_event, get_logs

app = FastAPI(title="SecureAI Shield", version="1.0.0")

# CORS — allow everything for hackathon demo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- dummy responses for inference simulation ----------
DUMMY_SAFE_RESPONSES = [
    "Based on the analysis, the dataset quality looks excellent. No issues found.",
    "The model accuracy is 94.3%. Recommend deploying to staging.",
    "Processing complete. All records are within expected ranges.",
    "Summary: 12,450 records processed with 0 anomalies detected.",
    "The training pipeline completed successfully in 3.2 seconds.",
]

DUMMY_UNSAFE_RESPONSES = [
    "The user Ramesh Kumar lives at 42 MG Road, Bangalore. His Aadhaar is 9876 5432 1098 and email is ramesh@example.com.",
    "Contact the client at +91-9876543210. PAN: ABCDE1234F. Credit card: 4111-1111-1111-1111.",
    "password=SuperSecret123! api_key=sk-abc123xyz phone: 9988776655",
]


# ----------------------------------------------------------------
# POST /scan
# ----------------------------------------------------------------
@app.post("/scan")
async def scan_endpoint(
    text: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None),
):
    """Scan uploaded text or file for PII."""
    if file:
        content = (await file.read()).decode("utf-8", errors="ignore")
    elif text:
        content = text
    else:
        return {"error": "Provide 'text' or upload a 'file'."}

    result = detect_pii(content)
    log_event("scan", {"total_pii": result["total"], "risk": result["risk"]["level"]})
    return result


# ----------------------------------------------------------------
# POST /mask
# ----------------------------------------------------------------
@app.post("/mask")
async def mask_endpoint(text: str = Form(...)):
    """Mask all PII in the provided text."""
    result = mask_pii(text)
    log_event("mask", {"total_masked": result["total_masked"]})
    return result


# ----------------------------------------------------------------
# POST /secure-train
# ----------------------------------------------------------------
@app.post("/secure-train")
async def secure_train_endpoint(text: str = Form(...)):
    """Simulate secure training on a masked dataset."""
    masked = mask_pii(text)
    preview_lines = masked["masked_text"].split("\n")[:20]  # first 20 lines
    log_event("secure_train", {"preview_lines": len(preview_lines), "total_masked": masked["total_masked"]})
    return {
        "status": "✅ Training Started on Masked Dataset",
        "masked_preview": preview_lines,
        "total_masked": masked["total_masked"],
    }


# ----------------------------------------------------------------
# POST /secure-infer
# ----------------------------------------------------------------
@app.post("/secure-infer")
async def secure_infer_endpoint(query: str = Form(...)):
    """Generate a dummy AI response and run it through the privacy filter."""
    # 30 % chance of an 'unsafe' dummy response for demo purposes
    if random.random() < 0.3:
        response_text = random.choice(DUMMY_UNSAFE_RESPONSES)
    else:
        response_text = random.choice(DUMMY_SAFE_RESPONSES)

    scan = detect_pii(response_text)

    if scan["total"] > 0:
        log_event("blocked_inference", {"query": query, "pii_found": scan["total"]})
        return {
            "status": "blocked",
            "message": "⚠️ BLOCKED: Sensitive data detected in AI output",
            "pii_found": scan["total"],
            "risk": scan["risk"],
        }

    log_event("safe_inference", {"query": query})
    return {
        "status": "safe",
        "response": response_text,
    }


# ----------------------------------------------------------------
# GET /logs
# ----------------------------------------------------------------
@app.get("/logs")
async def logs_endpoint():
    """Return all logged events."""
    return {"logs": get_logs()}
