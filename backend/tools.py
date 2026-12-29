
from database import get_connection


def get_order_details(order_id: str, phone_last4: str):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM orders WHERE order_id = ?",
        (order_id,)
    )
    order = cursor.fetchone()
    connection.close()

    if not order:
        return {
            "success": False,
            "message": "Order not found. Please check your order ID."
        }

    if order[2] != phone_last4:
        return {
            "success": False,
            "message": "Phone verification failed. Please check the last four digits."
        }

    return {
        "success": True,
        "order_id": order[0],
        "order_details": {
            "customer_name": order[1],
            "product": order[3],
            "amount": order[4],
            "payment_method": order[5],
            "status": order[6],
            "courier": order[7],
            "tracking_id": order[8],
            "delivery_info": order[9]
        }
    }

def cancel_order(order_id: str, phone_last4: str, confirmed: bool):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM orders WHERE order_id = ?",
        (order_id,)
    )
    order = cursor.fetchone()

    if not order:
        connection.close()
        return {
            "success": False,
            "message": "Order not found."
        }

    if order[2] != phone_last4:
        connection.close()
        return {
            "success": False,
            "message": "Phone verification failed."
        }

    if order[6] != "Processing":
        connection.close()
        return {
            "success": False,
            "message": f"This order cannot be cancelled because its status is {order[6]}."
        }

    if not confirmed:
        connection.close()
        return {
            "success": False,
            "confirmation_required": True,
            "message": "Please confirm that you want to cancel this order."
        }

    cursor.execute(
        "UPDATE orders SET status = ? WHERE order_id = ?",
        ("Cancelled", order_id)
    )

    connection.commit()
    connection.close()

    return {
        "success": True,
        "message": "Your order has been cancelled successfully.",
        "order_id": order_id,
        "status": "Cancelled"
    }

def transfer_to_human(customer_name: str, order_id: str, reason: str, summary: str):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS handoffs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT,
            order_id TEXT,
            reason TEXT,
            summary TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cursor.execute("""
        INSERT INTO handoffs (customer_name, order_id, reason, summary)
        VALUES (?, ?, ?, ?)
    """, (customer_name, order_id, reason, summary))

    handoff_id = cursor.lastrowid

    connection.commit()
    connection.close()

    return {
        "success": True,
        "message": "Customer has been transferred to a human support agent.",
        "handoff_id": handoff_id,
        "customer_name": customer_name,
        "order_id": order_id,
        "reason": reason,
        "summary": summary
    }
