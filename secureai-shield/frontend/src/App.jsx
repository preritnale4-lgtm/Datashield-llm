import { useState } from "react";
import UploadBox from "./components/UploadBox";
import ScanResults from "./components/ScanResults";
import MaskPreview from "./components/MaskPreview";
import InferenceBox from "./components/InferenceBox";
import LogsTable from "./components/LogsTable";

export default function App() {
    const [scanData, setScanData] = useState(null);
    const [rawText, setRawText] = useState("");

    return (
        <div className="app">
            {/* Header */}
            <header className="header">
                <div className="header-inner">
                    <div className="logo">
                        <span className="logo-icon">🛡️</span>
                        <div>
                            <h1>SecureAI Shield</h1>
                            <p className="tagline">Preventing Sensitive Data Leakage in AI Pipelines</p>
                        </div>
                    </div>
                    <div className="header-badges">
                        <span className="header-badge">🔒 PII Detection</span>
                        <span className="header-badge">🛡️ Auto Masking</span>
                        <span className="header-badge">🚀 Secure Training</span>
                    </div>
                </div>
            </header>

            {/* Dashboard */}
            <main className="dashboard">
                {/* Row 1: Upload + Results */}
                <section className="row">
                    <UploadBox onScanResult={setScanData} onTextAvailable={setRawText} />
                    <ScanResults data={scanData} />
                </section>

                {/* Row 2: Masking + Training */}
                <section className="row">
                    <MaskPreview originalText={rawText} />
                </section>

                {/* Row 3: Inference Firewall */}
                <section className="row">
                    <InferenceBox />
                </section>

                {/* Row 4: Logs */}
                <section className="row">
                    <LogsTable />
                </section>
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>SecureAI Shield &copy; 2026 — Hackathon MVP • Built with FastAPI + React</p>
            </footer>
        </div>
    );
}
