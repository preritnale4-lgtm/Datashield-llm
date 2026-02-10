import { useState } from "react";
import { maskText, secureTrain } from "../api";

export default function MaskPreview({ originalText }) {
    const [masked, setMasked] = useState(null);
    const [trainResult, setTrainResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleMask = async () => {
        if (!originalText) return;
        setLoading(true);
        try {
            const res = await maskText(originalText);
            setMasked(res);
        } catch {
            alert("Mask API error");
        }
        setLoading(false);
    };

    const handleTrain = async () => {
        if (!originalText) return;
        setLoading(true);
        try {
            const res = await secureTrain(originalText);
            setTrainResult(res);
        } catch {
            alert("Secure-train API error");
        }
        setLoading(false);
    };

    if (!originalText) return null;

    return (
        <div className="card mask-preview">
            <h2>🛡️ Mask &amp; Secure Training</h2>

            <div className="mask-actions">
                <button onClick={handleMask} disabled={loading} className="btn-primary">
                    {loading ? "Masking…" : "🔒 Mask PII"}
                </button>
                <button onClick={handleTrain} disabled={loading} className="btn-secondary">
                    🚀 Simulate Secure Training
                </button>
            </div>

            {masked && (
                <div className="mask-result">
                    <h3>Before → After</h3>
                    <div className="diff-columns">
                        <div className="diff-col">
                            <h4>Original</h4>
                            <pre>{originalText.slice(0, 1200)}{originalText.length > 1200 ? "\n…" : ""}</pre>
                        </div>
                        <div className="diff-col diff-col-masked">
                            <h4>Masked</h4>
                            <pre>{masked.masked_text.slice(0, 1200)}{masked.masked_text.length > 1200 ? "\n…" : ""}</pre>
                        </div>
                    </div>
                    <p><strong>{masked.total_masked}</strong> item(s) masked.</p>
                </div>
            )}

            {trainResult && (
                <div className="train-result">
                    <div className="train-status">{trainResult.status}</div>
                    <p><strong>Masked items:</strong> {trainResult.total_masked}</p>
                    <details>
                        <summary>Masked Dataset Preview ({trainResult.masked_preview?.length} lines)</summary>
                        <pre>{trainResult.masked_preview?.join("\n")}</pre>
                    </details>
                </div>
            )}
        </div>
    );
}
