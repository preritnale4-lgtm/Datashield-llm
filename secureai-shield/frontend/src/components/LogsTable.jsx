import { useEffect, useState } from "react";
import { fetchLogs } from "../api";

export default function LogsTable() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);

    const load = async () => {
        setLoading(true);
        try {
            const res = await fetchLogs();
            setLogs(res.logs || []);
        } catch {
            /* ignore if backend is down */
        }
        setLoading(false);
    };

    useEffect(() => { load(); }, []);

    const badgeClass = (type) => {
        if (type === "blocked_inference") return "badge badge-danger";
        if (type === "safe_inference") return "badge badge-success";
        if (type === "scan") return "badge badge-info";
        return "badge badge-default";
    };

    return (
        <div className="card logs-table">
            <div className="logs-header">
                <h2>📋 Event Logs</h2>
                <button className="btn-secondary btn-sm" onClick={load} disabled={loading}>
                    {loading ? "Loading…" : "🔄 Refresh"}
                </button>
            </div>

            {logs.length === 0 ? (
                <p className="empty">No events yet. Scan some data to get started!</p>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Timestamp</th>
                                <th>Event</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((l) => (
                                <tr key={l.id}>
                                    <td>{l.id}</td>
                                    <td className="mono ts">{new Date(l.timestamp).toLocaleString()}</td>
                                    <td><span className={badgeClass(l.event_type)}>{l.event_type}</span></td>
                                    <td className="mono details-cell">{l.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
