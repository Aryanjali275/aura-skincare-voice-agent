
import sqlite3

DB_NAME = "aura.db"

ORDERS = {
    "ORD-101": ("Priya Sharma", "4321", "Vitamin C Serum 30ml", 699, "Prepaid", "Out for Delivery", "BlueDart", "BD-982103", "By 6 PM today"),
    "ORD-102": ("Rahul Verma", "8890", "Hydrating Sunscreen SPF50", 499, "Prepaid", "Delivered", "Delhivery", "DL-441029", "14 days ago"),
    "ORD-103": ("Ananya Patel", "1177", "Green Tea Face Wash + Toner", 850, "COD", "Processing", None, None, "3 hours ago"),
    "ORD-104": ("Karan Mehta", "5602", "Night Repair Cream", 1250, "Prepaid", "Delivered", "BlueDart", "BD-982377", "3 days ago"),
    "ORD-105": ("Sneha Iyer", "7345", "Skincare Gift Box", 2799, "Prepaid", "Shipped", "Delhivery", "DL-441506", "In 2 days"),
    "ORD-106": ("Imran Khan", "2468", "Rose Toner glass bottle", 450, "COD", "Delivered", "BlueDart", "BD-982410", "Yesterday")
}


def get_connection():
    return sqlite3.connect(DB_NAME)


def initialize_database():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS orders (
            order_id TEXT PRIMARY KEY,
            customer_name TEXT,
            phone_last4 TEXT,
            product TEXT,
            amount REAL,
            payment_method TEXT,
            status TEXT,
            courier TEXT,
            tracking_id TEXT,
            delivery_info TEXT
        )
    """)

    for order_id, details in ORDERS.items():
        cursor.execute("""
            INSERT OR IGNORE INTO orders VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (order_id, *details))

    connection.commit()
    connection.close()


def get_all_orders():
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute("SELECT * FROM orders")
    orders = cursor.fetchall()
    connection.close()
    return orders


initialize_database()
