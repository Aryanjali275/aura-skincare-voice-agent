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

## 6. Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| GET | `/policies` | Retrieve brand policies |
| POST | `/orders/lookup` | Verify and retrieve order details |
| POST | `/orders/cancel` | Cancel an eligible order |
| POST | `/transfer` | Create a simulated human handoff |
| POST | `/calls` | Save a call record |
| GET | `/calls` | Retrieve call history |

## 7. Current Development Status

The following components have been implemented and tested locally:

- React frontend and Vapi voice integration.
- Manager control panel and local settings persistence.
- FastAPI backend and SQLite database.
- Order verification and lookup.
- Cancellation validation and database updates.
- Simulated human handoff.
- Call record storage and retrieval APIs.

Additional assignment requirements still require implementation and verification, including complete live voice-tool integration, voice selection and preview, live speaking-speed control, enhanced call history interface, demo data reset, and the selected Section 4 extension.

## 8. Future Improvements

- Complete real-time integration between Vapi and backend tools.
- Add multiple voice options with previews.
- Improve multilingual support for English, Hindi and Hinglish.
- Add live call analytics and response-time tracking.
- Build a manager dashboard for reviewing customer interactions.

## 9. Repository

GitHub: https://github.com/Aryanjali275/aura-skincare-voice-agent

