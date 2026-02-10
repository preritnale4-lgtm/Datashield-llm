"""
SecureAI Shield – Privacy Engine
Regex-based PII detection, masking, and risk scoring.
"""

import re
from typing import List, Dict, Any, Tuple

# ---------------------------------------------------------------------------
# Regex patterns for PII categories
# ---------------------------------------------------------------------------

PII_PATTERNS: Dict[str, re.Pattern] = {
    "EMAIL": re.compile(
        r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}", re.IGNORECASE
    ),
    "PHONE": re.compile(
        r"(?:\+?\d{1,3}[\s\-]?)?\(?\d{2,4}\)?[\s\-]?\d{3,4}[\s\-]?\d{3,4}"
    ),
    "AADHAAR": re.compile(r"\b\d{4}\s?\d{4}\s?\d{4}\b"),
    "PAN": re.compile(r"\b[A-Z]{5}\d{4}[A-Z]\b"),
    "CARD": re.compile(r"\b(?:\d{4}[\s\-]?){3}\d{4}\b"),
    "SECRET": re.compile(
        r"(?i)(?:password|passwd|pwd|secret|api[_\-]?key|access[_\-]?token|auth[_\-]?token)"
        r"[\s]*[:=]\s*[^\s,;\"']{4,}"
    ),
    "ADDRESS": re.compile(
        r"\b\d{1,5}\s+[\w\s]{2,30}(?:street|st|avenue|ave|road|rd|boulevard|blvd|lane|ln|drive|dr|nagar|colony|sector)\b",
        re.IGNORECASE,
    ),
}

# Mask labels
MASK_MAP: Dict[str, str] = {
    "EMAIL": "[EMAIL_MASKED]",
    "PHONE": "[PHONE_MASKED]",
    "AADHAAR": "[AADHAAR_MASKED]",
    "PAN": "[PAN_MASKED]",
    "CARD": "[CARD_MASKED]",
    "SECRET": "[SECRET_MASKED]",
    "ADDRESS": "[ADDRESS_MASKED]",
}

# Severity weights for risk scoring
SEVERITY: Dict[str, int] = {
    "AADHAAR": 3,
    "CARD": 3,
    "SECRET": 3,
    "PAN": 2,
    "EMAIL": 1,
    "PHONE": 1,
    "ADDRESS": 1,
}


# ---------------------------------------------------------------------------
# Detection
# ---------------------------------------------------------------------------

def detect_pii(text: str) -> Dict[str, Any]:
    """Scan *text* and return all PII matches with category counts."""
    detections: List[Dict[str, Any]] = []
    counts: Dict[str, int] = {}

    for pii_type, pattern in PII_PATTERNS.items():
        for match in pattern.finditer(text):
            detections.append(
                {
                    "type": pii_type,
                    "value": match.group(),
                    "start": match.start(),
                    "end": match.end(),
                }
            )
            counts[pii_type] = counts.get(pii_type, 0) + 1

    risk = compute_risk_score(detections)
    return {
        "detections": detections,
        "counts": counts,
        "total": len(detections),
        "risk": risk,
    }


# ---------------------------------------------------------------------------
# Masking
# ---------------------------------------------------------------------------

def mask_pii(text: str) -> Dict[str, Any]:
    """Replace every detected PII span with its mask token.

    Returns the masked text and a masking map (original → mask).
    """
    result = detect_pii(text)
    detections = result["detections"]

    # Sort detections by start position descending so replacements don't shift indices
    detections_sorted = sorted(detections, key=lambda d: d["start"], reverse=True)

    masking_map: List[Dict[str, str]] = []
    masked_text = text

    for det in detections_sorted:
        mask_label = MASK_MAP.get(det["type"], "[MASKED]")
        masked_text = masked_text[: det["start"]] + mask_label + masked_text[det["end"] :]
        masking_map.append({"original": det["value"], "masked_as": mask_label, "type": det["type"]})

    return {
        "masked_text": masked_text,
        "masking_map": masking_map,
        "total_masked": len(masking_map),
    }


# ---------------------------------------------------------------------------
# Risk score
# ---------------------------------------------------------------------------

def compute_risk_score(detections: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Compute weighted risk score from detections list."""
    if not detections:
        return {"level": "NONE", "score": 0, "details": "No PII detected."}

    score = sum(SEVERITY.get(d["type"], 1) for d in detections)

    if score <= 2:
        level = "LOW"
    elif score <= 6:
        level = "MEDIUM"
    else:
        level = "HIGH"

    return {"level": level, "score": score, "details": f"{len(detections)} PII item(s) found."}
