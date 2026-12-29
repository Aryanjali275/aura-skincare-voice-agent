# Aura Skincare – AI Voice Customer Support Assistant

## 1. Project Overview

Aura Skincare is a browser-based AI voice customer support application featuring an assistant named **Aria**.

Aria helps customers with common skincare order-related questions, including order tracking, cancellations, shipping, returns and payment policies.

The application also includes a manager control panel that allows support managers to customize Aria's communication style.

## 2. Features

### AI Voice Assistant
- Browser-based voice conversations using the microphone and speaker.
- AI-powered customer support using Vapi.
- Live conversation transcript.
- Friendly and conversational assistant persona.
- Customer support for Aura Skincare policies.

### Manager Control Panel
- Three communication tones: Friendly, Formal and Empathetic.
- Adjustable speaking speed setting.
- Language preference settings.
- Short and Detailed response options.
- Custom instructions for the assistant.
- Settings saved using browser local storage.
- Reset settings to default values.

### Backend and Database
- FastAPI backend.
- SQLite database for storing order information.
- Customer order verification using order ID and last four phone digits.
- Order lookup functionality.
- Order cancellation with backend validation.
- Simulated human handoff.
- Call record storage and retrieval.

### Security and Business Rules
- Order information is returned only after customer verification.
- Orders can only be cancelled when their status is Processing.
- Cancellation requires customer confirmation.
- Medical advice is not provided.
- Official brand policies take priority over custom instructions.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS, Tailwind CSS |
| Voice AI | Vapi |
| Backend | Python, FastAPI |
| Database | SQLite |
| API Testing | Swagger UI |
| Version Control | Git and GitHub |

## 4. Project Structure

```text
aura-skincare/
│
├── frontend/
│   ├── src/
│   │   ├── assistant/
│   │   │   ├── AriaAssistant.jsx
│   │   │   ├── AriaAssistant.css
│   │   │   └── vapi.js
│   │   │
│   │   ├── components/
│   │   │   ├── ManagerPanel.jsx
│   │   │   └── ManagerPanel.css
│   │   │
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── index.css
│   │
│   ├── .env
│   └── package.json
│
├── backend/
│   ├── mains.py
│   ├── database.py
│   ├── tools.py
│   ├── policies.py
│   ├── call_records.py
│   ├── requirements.txt
│   └── aura.db
│
├── .gitignore
├── README.md
├── DECISIONS.md
└── .env.example
```

## 5. Architecture

```mermaid
flowchart TD
    A[Customer] --> B[React Frontend]
    B --> C[Vapi Voice Assistant]
    B --> D[Manager Control Panel]
    C --> E[AI Conversation]
    E --> F[FastAPI Backend]
    F --> G[Order Management]
    F --> H[Policy Management]
    F --> I[Call Records]
    G --> J[SQLite Database]
    I --> J
```

## 6. Installation and Setup

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git
- Vapi account

### Step 1: Clone the Repository

```bash
git clone https://github.com/Aryanjali275/aura-skincare-voice-agent.git
```

Navigate into the project:

```bash
cd aura-skincare-voice-agent
```

### Step 2: Setup Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend server:

```bash
uvicorn mains:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### Step 3: Setup Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_VAPI_PUBLIC_KEY=your_vapi_public_key
VITE_VAPI_ASSISTANT_ID=your_vapi_assistant_id
```

Add your own Vapi credentials.

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 7. Sample Orders

The application uses the following sample customer orders:

| Order ID | Customer | Phone Last 4 | Status |
|---|---|---|---|
| ORD-101 | Priya Sharma | 4321 | Out for Delivery |
| ORD-102 | Rahul Verma | 8890 | Delivered |
| ORD-103 | Ananya Patel | 1177 | Processing |
| ORD-104 | Karan Mehta | 5602 | Delivered |
| ORD-105 | Sneha Iyer | 7345 | Shipped |
| ORD-106 | Imran Khan | 2468 | Delivered |

These records are intended for demonstration and testing.

## 8. Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| GET | `/policies` | Retrieve brand policies |
| POST | `/orders/lookup` | Verify and retrieve order details |
| POST | `/orders/cancel` | Cancel an eligible order |
| POST | `/transfer` | Create a simulated human handoff |
| POST | `/calls` | Save a call record |
| GET | `/calls` | Retrieve call history |

## 9. Business Policies

Aria follows the official Aura Skincare policies:

- Free shipping on orders of ₹499 or above.
- Shipping charge of ₹50 for orders below ₹499.
- Standard delivery within 3–5 business days.
- Returns accepted within 7 days of delivery for unopened and unused products in original packaging.
- Damaged products must be reported within 48 hours with photographs.
- Order cancellation is permitted only while Processing.
- COD is available for orders up to ₹2,500.
- Aria does not provide medical advice.

## 10. Security

- API credentials are stored in environment variables.
- `.env` files and local database files are excluded from Git.
- Customer order information requires verification.
- Backend validation enforces order cancellation restrictions.

Never commit private API credentials to GitHub.

## 11. Current Development Status

The following components have been implemented and tested locally:

- React frontend and Vapi voice integration.
- Manager control panel and local settings persistence.
- FastAPI backend and SQLite database.
- Order verification and lookup.
- Cancellation validation and database updates.
- Simulated human handoff.
- Call record storage and retrieval APIs.

Additional assignment requirements still require implementation and verification, including complete live voice-tool integration, voice selection and preview, live speaking-speed control, enhanced call history interface, demo data reset, and the selected Section 4 extension.

## 12. Future Improvements

- Complete real-time integration between Vapi and backend tools.
- Add multiple voice options with previews.
- Improve multilingual support for English, Hindi and Hinglish.
- Add live call analytics and response-time tracking.
- Build a manager dashboard for reviewing customer interactions.

## 13. Repository

GitHub: https://github.com/Aryanjali275/aura-skincare-voice-agent

---

**Aura Skincare – AI-Powered Customer Support Assistant**

Developed as part of the DataStraw AI + Tech Intern Hiring Assignment.
