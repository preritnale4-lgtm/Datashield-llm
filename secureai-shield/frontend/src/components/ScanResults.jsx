export default function ScanResults({ data }) {
    if (!data) return null;

    const riskColor =
        data.risk?.level === "HIGH"
            ? "var(--danger)"
            : data.risk?.level === "MEDIUM"
                ? "var(--warning)"
                : "var(--success)";

    return (
        <div className="card scan-results">
            <h2>🔎 Scan Results</h2>

            <div className="risk-badge" style={{ background: riskColor }}>
                {data.risk?.level ?? "NONE"} RISK — Score: {data.risk?.score ?? 0}
            </div>

            <p className="scan-summary">
                <strong>{data.total}</strong> PII item(s) detected across{" "}
                <strong>{Object.keys(data.counts || {}).length}</strong> categories.
            </p>

            {/* Counts chips */}
            <div className="chips">
                {Object.entries(data.counts || {}).map(([type, count]) => (
                    <span key={type} className="chip">
                        {type}: {count}
                    </span>
                ))}
            </div>

            {/* Detection table */}
            {data.detections?.length > 0 && (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Type</th>
                                <th>Value</th>
                                <th>Position</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.detections.map((d, i) => (
                                <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td><span className="chip chip-sm">{d.type}</span></td>
                                    <td className="mono">{d.value}</td>
                                    <td>{d.start}–{d.end}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
