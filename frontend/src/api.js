
const API_BASE_URL = 'http://127.0.0.1:8000'

export async function getPolicies() {
  const response = await fetch(`${API_BASE_URL}/policies`)

  if (!response.ok) {
    throw new Error('Unable to fetch policies')
  }

  return response.json()
}

export async function lookupOrder(orderId, phoneLast4) {
  const response = await fetch(`${API_BASE_URL}/orders/lookup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      order_id: orderId,
      phone_last4: phoneLast4
    })
  })

  return response.json()
}

export async function getCallHistory() {
  const response = await fetch(`${API_BASE_URL}/calls`)
  return response.json()
}
