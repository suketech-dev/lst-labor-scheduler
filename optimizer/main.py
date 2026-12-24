"""FastAPI microservice exposing Google OR-Tools CP-SAT shift optimizer."""
from __future__ import annotations
import hmac
import os
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from solver import optimize_schedule

app = FastAPI(title="LST Labor Scheduler Optimizer", version="3.0.0")

allowed_origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "*").split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "x-optimizer-key"],
)


class OptimizeRequest(BaseModel):
    config: Dict[str, Any]
    wfm: Dict[str, Any]
    shifts: List[Dict[str, Any]] = Field(min_length=1)
    modes: Optional[List[str]] = None


def _check_auth(x_optimizer_key: Optional[str]) -> None:
    secret = os.getenv("OPTIMIZER_SECRET", "")
    if not secret:
        return
    if not x_optimizer_key or not hmac.compare_digest(x_optimizer_key, secret):
        raise HTTPException(status_code=401, detail="Invalid x-optimizer-key")


@app.get("/health")
def health() -> Dict[str, Any]:
    return {"ok": True, "engine": "ortools-cp-sat", "version": "3.0.0"}


@app.post("/optimize")
def optimize(req: OptimizeRequest, x_optimizer_key: Optional[str] = Header(default=None)) -> Dict[str, Any]:
    _check_auth(x_optimizer_key)
    return optimize_schedule(req.model_dump())
