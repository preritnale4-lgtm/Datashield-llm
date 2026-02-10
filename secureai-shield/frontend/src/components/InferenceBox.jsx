import { useState } from "react";
import { secureInfer } from "../api";

export default function InferenceBox() {
    const [query, setQuery] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleInfer = async () => {
        if (!query.trim()) return;
        setLoading(true);
        setResult(null);
        try {
            const res = await secureInfer(query);
            setResult(res);
        } catch {
            alert("Inference API error");
        }
        setLoading(false);
    };

    return (
        <div className="card inference-box">
            <h2>🤖 Inference Firewall Playground</h2>
            <p className="hint">Ask the AI anything. Responses containing PII will be blocked.</p>
            <div className="infer-input-row">
                <input
                    type="text"
                    placeholder="e.g. Give me the user's profile details…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleInfer()}
                />
                <button className="btn-primary" onClick={handleInfer} disabled={loading || !query.trim()}>
                    {loading ? "⏳" : "Send ➤"}
                </button>
            </div>

            {result && (
                <div className={`infer-result ${result.status}`}>
                    {result.status === "blocked" ? (
                        <>
                            <div className="blocked-banner">
                                ⚠️ BLOCKED: Sensitive data detected in AI output
                            </div>
                            <p>PII items found: <strong>{result.pii_found}</strong></p>
                            <p>Risk: <strong>{result.risk?.level}</strong> (Score: {result.risk?.score})</p>
                        </>
                    ) : (
                        <>
                            <div className="safe-banner">✅ Response is safe</div>
                            <p className="ai-response">{result.response}</p>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
