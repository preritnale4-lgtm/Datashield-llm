"""
SecureAI Shield – Event Logger
SQLite-backed logger for all privacy events.
"""

import sqlite3
import os
import json
from datetime import datetime, timezone
from typing import List, Dict, Any

DB_PATH = os.path.join(os.path.dirname(__file__), "logs.db")


def _get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            event_type TEXT NOT NULL,
            details TEXT NOT NULL
        )
        """
    )
    conn.commit()
    return conn


def log_event(event_type: str, details: Any) -> Dict[str, Any]:
    """Insert a log entry and return it."""
    conn = _get_conn()
    ts = datetime.now(timezone.utc).isoformat()
    details_str = json.dumps(details) if not isinstance(details, str) else details
    cur = conn.execute(
        "INSERT INTO logs (timestamp, event_type, details) VALUES (?, ?, ?)",
        (ts, event_type, details_str),
    )
    conn.commit()
    entry = {
        "id": cur.lastrowid,
        "timestamp": ts,
        "event_type": event_type,
        "details": details_str,
    }
    conn.close()
    return entry


def get_logs(limit: int = 200) -> List[Dict[str, Any]]:
    """Return the most recent *limit* log entries (newest first)."""
    conn = _get_conn()
    rows = conn.execute(
        "SELECT id, timestamp, event_type, details FROM logs ORDER BY id DESC LIMIT ?",
        (limit,),
    ).fetchall()
    conn.close()
    return [dict(r) for r in rows]
