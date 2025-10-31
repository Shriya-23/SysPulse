from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import psutil
import sqlite3
from datetime import datetime

app = FastAPI(title="SysPulse Backend")

# Allow CORS from frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup
conn = sqlite3.connect("database.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS stats_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TEXT,
    cpu REAL,
    memory REAL,
    disk REAL,
    network_sent REAL,
    network_recv REAL
)
""")
conn.commit()

# Helper function to get system stats
def get_system_stats():
    cpu = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory().percent
    disk = psutil.disk_usage('/').percent
    net_io = psutil.net_io_counters()
    network_sent = net_io.bytes_sent / 1024  # KB
    network_recv = net_io.bytes_recv / 1024  # KB
    return {
        "cpu": cpu,
        "memory": memory,
        "disk": disk,
        "network_sent": network_sent,
        "network_recv": network_recv,
    }

# Endpoint: Live stats
@app.get("/stats/live")
def live_stats():
    stats = get_system_stats()
    
    # Insert into history
    cursor.execute("""
    INSERT INTO stats_history (timestamp, cpu, memory, disk, network_sent, network_recv)
    VALUES (?, ?, ?, ?, ?, ?)
    """, (
        datetime.now().strftime("%H:%M:%S"),
        stats["cpu"],
        stats["memory"],
        stats["disk"],
        stats["network_sent"],
        stats["network_recv"]
    ))
    conn.commit()

    return stats

# Endpoint: History for charts
@app.get("/stats/history")
def stats_history(limit: int = 10):
    cursor.execute("""
    SELECT timestamp, cpu, memory, disk, network_sent, network_recv
    FROM stats_history
    ORDER BY id DESC
    LIMIT ?
    """, (limit,))
    rows = cursor.fetchall()
    # Convert to list of dicts and reverse (oldest first)
    history = []
    for row in reversed(rows):
        history.append({
            "time": row[0],
            "cpu": row[1],
            "memory": row[2],
            "disk": row[3],
            "network_sent": row[4],
            "network_recv": row[5],
        })
    return history
