import { useState } from "react";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [clicks, setClicks] = useState(0);
  const [trackingCode, setTrackingCode] = useState("");

  const sendShortenPayload = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ originalUrl: longUrl }),
    })
      .then((res) => res.json())
      .then((data) => {
        setShortUrl(data.shortUrl);
        setTrackingCode(data.shortCode);
        setClicks(0); // Reset analytics tracking monitor for newly requested link
      })
      .catch((err) => console.error("Network write fault:", err));
  };

  const pullTelemetryUpdates = () => {
    if (!trackingCode) return;
    fetch(`http://localhost:5000/api/analytics/${trackingCode}`)
      .then((res) => res.json())
      .then((data) => setClicks(data.redirectCount))
      .catch((err) => console.error("Telemetry fetch fault:", err));
  };

  return (
    <div
      style={{
        padding: "50px",
        fontFamily: "monospace",
        backgroundColor: "#0f172a",
        color: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ color: "#38bdf8" }}>
        ⚡ Enterprise Network URL Compactor & Telemetry Pipeline
      </h2>
      <p style={{ color: "#94a3b8" }}>
        Demonstrating Base62 string serialization and low-latency algorithmic
        data routing.
      </p>

      <form onSubmit={sendShortenPayload} style={{ margin: "30px 0" }}>
        <input
          type="url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="Paste targeted enterprise destination route link..."
          style={{
            padding: "14px",
            width: "400px",
            borderRadius: "6px",
            border: "1px solid #334155",
            backgroundColor: "#1e293b",
            color: "#fff",
            marginRight: "12px",
          }}
          required
        />
        <button
          type="submit"
          style={{
            padding: "14px 24px",
            backgroundColor: "#2563eb",
            border: "none",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            borderRadius: "6px",
            transition: "0.2s",
          }}
        >
          Execute Compression
        </button>
      </form>

      {shortUrl && (
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #334155",
            maxWidth: "550px",
          }}
        >
          <p style={{ fontSize: "15px" }}>
            <strong>Generated Dynamic Route:</strong>{" "}
            <a
              href={shortUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#38bdf8", textDecoration: "underline" }}
            >
              {shortUrl}
            </a>
          </p>
          <p style={{ fontSize: "15px", marginTop: "15px" }}>
            Total Inbound Redirections Tracked:{" "}
            <strong style={{ color: "#4ade80", fontSize: "20px" }}>
              {clicks}
            </strong>
          </p>
          <button
            onClick={pullTelemetryUpdates}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              backgroundColor: "#475569",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              borderRadius: "4px",
              fontWeight: "bold",
            }}
          >
            Synchronize Live Logs
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
