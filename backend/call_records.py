
import json
from datetime import datetime, timezone
from database import get_connection


def initialize_call_records():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS call_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT,
            started_at TEXT,
            duration_seconds INTEGER,
            transcript TEXT,
            tools_used TEXT,
            outcome TEXT
        )
    """)

    connection.commit()
    connection.close()


def save_call(customer_name, duration_seconds, transcript, tools_used, outcome):
    connection = get_connection()
    cursor = connection.cursor()

    started_at = datetime.now(timezone.utc).isoformat()

    cursor.execute("""
        INSERT INTO call_records
        (customer_name, started_at, duration_seconds, transcript, tools_used, outcome)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        customer_name,
        started_at,
        duration_seconds,
        json.dumps(transcript),
        json.dumps(tools_used),
        outcome
    ))

    call_id = cursor.lastrowid

    connection.commit()
    connection.close()

    return {
        "success": True,
        "call_id": call_id,
        "message": "Call record saved successfully."
    }


def get_call_records():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        SELECT id, customer_name, started_at, duration_seconds,
               transcript, tools_used, outcome
        FROM call_records
        ORDER BY id DESC
    """)

    records = cursor.fetchall()
    connection.close()

    return [
        {
            "call_id": record[0],
            "customer_name": record[1],
            "started_at": record[2],
            "duration_seconds": record[3],
            "transcript": json.loads(record[4]),
            "tools_used": json.loads(record[5]),
            "outcome": record[6]
        }
        for record in records
    ]


initialize_call_records()
