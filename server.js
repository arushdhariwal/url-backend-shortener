const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-Memory Database blocks (Simulating high-speed Redis caching data structures)
const urlLookupTable = {};       
const telemetryTracker = {}; 
let transactionSequenceId = 100000; // Counter sequence to completely prevent hash collisions

const BASE62_ALPHABET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

// Algorithmic Base62 Data Compactor
function runBase62Encoding(id) {
    let shortCode = "";
    while (id > 0) {
        shortCode = BASE62_ALPHABET[id % 62] + shortCode;
        id = Math.floor(id / 62);
    }
    return shortCode;
}

// REST API: Endpoint to process and compress long inbound URLs
app.post('/api/shorten', (req, res) => {
    const { originalUrl } = req.body;
    if (!originalUrl) return res.status(400).json({ error: "Destination target URL path is required" });

    // Atomically increment sequence pointer to isolate data tracks
    transactionSequenceId++; 
    const shortCode = runBase62Encoding(transactionSequenceId);

    // Save state mappings
    urlLookupTable[shortCode] = originalUrl;
    telemetryTracker[shortCode] = { redirectCount: 0, clickLogs: [] };

    res.status(201).json({ 
        shortUrl: `http://localhost:5000/${shortCode}`,
        shortCode 
    });
});

// High-Throughput Traffic Routing Engine (Processes immediate 302 network redirects)
app.get('/:shortCode', (req, res) => {
    const { shortCode } = req.params;
    const targetedDestinationUrl = urlLookupTable[shortCode];

    if (targetedDestinationUrl) {
        // Compute active traffic telemetry with zero look-up database delay
        telemetryTracker[shortCode].redirectCount++;
        telemetryTracker[shortCode].clickLogs.push({ ip: req.ip, timestamp: new Date().toLocaleTimeString() });
        
        // Issue high-performance standard HTTP 302 redirect
        return res.redirect(targetedDestinationUrl);
    }
    res.status(404).send("<h1>404 Error: Targeted Redirection Path Expired or Invalid</h1>");
});

// REST API: Fetch live system analytics data streams
app.get('/api/analytics/:shortCode', (req, res) => {
    const activeStats = telemetryTracker[req.params.shortCode];
    if (!activeStats) return res.status(404).json({ error: "Data telemetry mapping track missing" });
    res.json(activeStats);
});

app.listen(5000, () => console.log("⚡ Core Redirection Engine operating actively on port 5000"));
