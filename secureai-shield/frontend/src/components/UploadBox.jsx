import { useState } from "react";
import { scanText, scanFile } from "../api";

export default function UploadBox({ onScanResult, onTextAvailable }) {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [fileName, setFileName] = useState("");

    const handlePaste = async () => {
        if (!text.trim()) return;
        setLoading(true);
        try {
            const result = await scanText(text);
            onScanResult(result);
            onTextAvailable(text);
        } catch (e) {
            alert("Backend error – is the server running?");
        }
        setLoading(false);
    };

    const handleFile = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setFileName(file.name);

        // Also read file text for masking later
        const reader = new FileReader();
        reader.onload = async (ev) => {
            const content = ev.target.result;
            setText(content);
            onTextAvailable(content);
        };
        reader.readAsText(file);

        setLoading(true);
        try {
            const result = await scanFile(file);
            onScanResult(result);
        } catch (e) {
            alert("Backend error – is the server running?");
        }
        setLoading(false);
    };

    return (
        <div className="card upload-box">
            <h2>📂 Upload Dataset / Paste Text</h2>
            <textarea
                rows={7}
                placeholder="Paste your text or CSV data here…"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="upload-actions">
                <button onClick={handlePaste} disabled={loading || !text.trim()} className="btn-primary">
                    {loading ? "Scanning…" : "🔍 Scan Text"}
                </button>
                <label className="btn-secondary file-label">
                    📎 Upload File
                    <input type="file" accept=".csv,.txt,.json" onChange={handleFile} hidden />
                </label>
                {fileName && <span className="file-name">{fileName}</span>}
            </div>
        </div>
    );
}
