# 🛡️ SecureAI Shield

**Preventing Sensitive Data Leakage in AI Pipelines**

SecureAI Shield is an end-to-end privacy firewall that **detects**, **masks**, **blocks**, and **logs** sensitive data (PII) flowing through AI pipelines — from dataset upload to model inference.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **📂 Dataset Upload & Scan** | Upload CSV/TXT or paste text — instantly detects Email, Phone, Aadhaar, PAN, Credit Card, Secrets/API Keys, and Addresses |
| **🔒 Auto Masking** | Replaces every PII with `[TYPE_MASKED]` tokens and returns a before/after comparison with masking map |
| **🚀 Secure Training Simulation** | Masks the dataset first, then simulates training on the sanitized version |
| **🤖 Inference Firewall** | AI response pass-through filter — blocks any output containing PII before it reaches the user |
| **📋 Monitoring & Logs** | Every scan, mask, block, and safe-pass event is logged with timestamps in SQLite |
| **⚠️ Risk Scoring** | Weighted risk levels (LOW / MEDIUM / HIGH) with severity weights for Aadhaar, Card, and Secrets |

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python · FastAPI · SQLite |
| Frontend | React 18 · Vite 6 |
| PII Detection | Regex-based pattern matching |
| Styling | Vanilla CSS (dark cybersecurity theme) |

---

## 📁 Project Structure

```
secureai-shield/
├── backend/
│   ├── main.py               # FastAPI app (5 endpoints + CORS)
│   ├── privacy_engine.py     # PII detection, masking & risk scoring
│   ├── logger.py             # SQLite event logger
│   ├── requirements.txt
│   └── sample_data.csv       # Demo dataset with fake PII
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx            # Dashboard layout
        ├── api.js             # API helper functions
        ├── index.css          # Global styles
        └── components/
            ├── UploadBox.jsx      # File upload / text paste
            ├── ScanResults.jsx    # PII counts, risk badge, detections table
            ├── MaskPreview.jsx    # Before/after masking + secure training
            ├── InferenceBox.jsx   # AI query with blocked/safe response
            └── LogsTable.jsx      # Event logs viewer
```

---

## 🔥 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/scan` | Scan text or uploaded file for PII → returns detections + risk score |
| `POST` | `/mask` | Mask all PII in text → returns masked output + masking map |
| `POST` | `/secure-train` | Mask dataset & simulate secure training → returns preview + status |
| `POST` | `/secure-infer` | Run AI inference through privacy filter → safe response or blocked |
| `GET`  | `/logs` | Retrieve all logged events |

---

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+

### Backend

```bash
cd secureai-shield/backend
pip install -r requirements.txt
uvicorn main:app --reload
```

> Server runs on **http://localhost:8000**

### Frontend

```bash
cd secureai-shield/frontend
npm install
npm run dev
```

> App runs on **http://localhost:5173**

---

## 🧪 Demo Data

A `sample_data.csv` file is included with realistic fake PII:

| Field | Example |
|-------|---------|
| Aadhaar | `2345 6789 0123` |
| PAN | `ABCDE1234F` |
| Credit Card | `4111-1111-1111-1111` |
| Email | `rahul.sharma@gmail.com` |
| Phone | `+91-9876543210` |
| Password | `password=MySecret@99` |
| API Key | `api_key=sk-live-abc123xyz` |

---

## ⚠️ Risk Score Calculation

| PII Count | Risk Level |
|-----------|-----------|
| 1–2 items (weighted) | 🟢 LOW |
| 3–6 items (weighted) | 🟡 MEDIUM |
| 7+ items (weighted) | 🔴 HIGH |

**High-severity types** (weight = 3): Aadhaar, Credit Card, Secrets/Passwords  
**Medium-severity types** (weight = 2): PAN  
**Standard types** (weight = 1): Email, Phone, Address

---

## 📄 License

MIT

---

> Built for Hackathon 2026 🏆