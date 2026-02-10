const API_BASE = "http://localhost:8000";

export async function scanText(text) {
    const form = new FormData();
    form.append("text", text);
    const res = await fetch(`${API_BASE}/scan`, { method: "POST", body: form });
    return res.json();
}

export async function scanFile(file) {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch(`${API_BASE}/scan`, { method: "POST", body: form });
    return res.json();
}

export async function maskText(text) {
    const form = new FormData();
    form.append("text", text);
    const res = await fetch(`${API_BASE}/mask`, { method: "POST", body: form });
    return res.json();
}

export async function secureTrain(text) {
    const form = new FormData();
    form.append("text", text);
    const res = await fetch(`${API_BASE}/secure-train`, { method: "POST", body: form });
    return res.json();
}

export async function secureInfer(query) {
    const form = new FormData();
    form.append("query", query);
    const res = await fetch(`${API_BASE}/secure-infer`, { method: "POST", body: form });
    return res.json();
}

export async function fetchLogs() {
    const res = await fetch(`${API_BASE}/logs`);
    return res.json();
}
