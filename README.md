# ⚡ Distributed, Low-Latency URL Compactor & Telemetry Pipeline

A high-performance, deterministic URL shortener backend paired with a live tracking analytics dashboard. This platform replaces traditional, collision-prone random generation with a predictable, high-throughput string serialization model designed for web-scale distribution.

---

## 🎯 Architectural Highlights (System Design Review)

*   **Algorithmic Optimization:** Engineered a custom, deterministic **Base62 encoding sequence generator** combined with an atomic transaction counter to completely eliminate string collision overhead, achieving guaranteed $O(1)$ routing lookup performance.
*   **Low-Latency Performance:** Designed an internal routing matrix utilizing low-overhead data maps to achieve sub-millisecond route translations, executing instant **HTTP 302 temporary network redirects**.
*   **Asynchronous Telemetry Stream:** Implemented non-blocking event loops to seamlessly intercept incoming network traffic, capturing IP footprints and timestamps to power live metrics dashboards.

---

## 🚀 Future Enterprise Scaling Roadmap

To upgrade this local core to production-grade availability handling millions of concurrent payloads:
1.  **Distributed Unique ID Coordinator:** Transition the numeric tracking sequence to a **Twitter Snowflake** or **Apache Zookeeper** node coordinator to prevent sequence synchronization locks across clustered servers.
2.  **Hybrid Caching Tier:** Place a distributed **Redis Cache** in front of a relational database persistent store (like **PostgreSQL**) using a *Least Recently Used (LRU)* cache eviction policy to maintain an ultra-fast data read tier.
3.  **Decoupled Ingestion Pipeline:** Offload incoming tracking telemetry streams directly into a **RabbitMQ** or **Apache Kafka** message broker. This ensures logging writes do not block the critical request path under intense traffic.

---

## 🛠️ Tech Stack & Internal Mechanics
*   **Backend Node/Express Engine:** Non-blocking asynchronous JavaScript execution using core middleware setups.
*   **Frontend React UI Canvas:** Modern reactive rendering model managing live websocket-like manual stream synchronizations.
*   **Data Serialization Engine:** Numerical-to-Base62 conversion alphabet matrix mapping.

---

## ⚙️ Local Execution

### 1. Launch the Backend Infrastructure
Navigate into the backend root layout and boot the server cluster:
```bash
npm install
node server.js
```
*The engine activates default tracking on port `5000`.*

### 2. Boot the UI Layer
In a separate terminal workspace, spin up the local development port:
```bash
cd url-engine-frontend
npm install
npm run dev
```
