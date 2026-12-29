
POLICIES = {
    "shipping": {
        "free_shipping": "Free shipping on orders of ₹499 or more.",
        "shipping_fee": "Orders below ₹499 have a shipping fee of ₹50.",
        "delivery_time": "Delivery usually takes 3–5 business days."
    },

    "returns": {
        "return_window": "Returns are accepted within 7 days of delivery.",
        "conditions": "Products must be unopened, unused and in their original packaging."
    },

    "damaged_products": {
        "report_window": "Damaged or defective products must be reported within 48 hours of delivery.",
        "requirement": "Customers must provide photos of the damaged product.",
        "resolution": "A replacement can be arranged after verification."
    },

    "cancellation": {
        "allowed_status": "Processing",
        "not_allowed": "Orders that are Shipped or Out for Delivery cannot be cancelled.",
        "alternative": "Customers may refuse delivery at the door."
    },

    "cod": {
        "maximum_amount": 2500,
        "payment_methods": ["Cash", "UPI"]
    },

    "medical_advice": {
        "rule": "Never provide medical advice.",
        "response": "Please consult a qualified doctor or dermatologist for medical concerns."
    },

    "discounts": {
        "rule": "Only offer discounts explicitly added by the manager in custom instructions."
    }
}


def get_all_policies():
    return POLICIES
