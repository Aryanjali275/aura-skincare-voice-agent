from typing import List, Dict, Any
from call_records import save_call, get_call_records
from policies import get_all_policies
from fastapi import FastAPI
from pydantic import BaseModel
from tools import get_order_details, cancel_order, transfer_to_human

app = FastAPI(title="Aura Skincare API")
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class OrderRequest(BaseModel):
    order_id: str
    phone_last4: str

class CancelRequest(BaseModel):
    order_id: str
    phone_last4: str
    confirmed: bool

class HandoffRequest(BaseModel):
    customer_name: str
    order_id: str
    reason: str
    summary: str

class CallRecordRequest(BaseModel):
    customer_name: str
    duration_seconds: int
    transcript: List[Dict[str, Any]]
    tools_used: List[str]
    outcome: str

@app.get("/policies")
def get_policies():
    return get_all_policies()


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.post("/orders/lookup")
def lookup_order(request: OrderRequest):
    return get_order_details(
        request.order_id,
        request.phone_last4
    )

@app.post("/transfer")
def human_handoff(request: HandoffRequest):
    return transfer_to_human(
        request.customer_name,
        request.order_id,
        request.reason,
        request.summary
    )
@app.post("/calls")
def create_call_record(request: CallRecordRequest):
    return save_call(
        request.customer_name,
        request.duration_seconds,
        request.transcript,
        request.tools_used,
        request.outcome
    )


@app.get("/calls")
def list_call_records():
    return get_call_records()

@app.post("/orders/cancel")
def cancel_customer_order(request: CancelRequest):
    return cancel_order(
        request.order_id,
        request.phone_last4,
        request.confirmed
    )