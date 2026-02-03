"""
Run models with idempotency support
"""
from datetime import datetime, timedelta
from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field
from enum import Enum
import uuid


class RunState(str, Enum):
    """Run states (matches canon)"""
    QUEUED = "queued"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"


class ConfidenceLevel(str, Enum):
    """Confidence levels (matches canon)"""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class EvidenceSummary(BaseModel):
    """Structured evidence summary"""
    sources_used: int
    signals_processed: int
    confidence_factors: List[str]
    gaps: List[str] = Field(default_factory=list)


class RunCreate(BaseModel):
    """Request to create a run"""
    workspace_id: str
    agent_id: str
    idempotency_key: Optional[str] = None
    inputs: Dict[str, Any] = Field(default_factory=dict)


class Run(BaseModel):
    """Run model"""
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    workspace_id: str
    agent_id: str
    status: RunState = RunState.QUEUED
    state: Optional[str] = None  # Domain-specific state
    confidence: Optional[ConfidenceLevel] = None
    evidence_summary: Optional[EvidenceSummary] = None
    reason: Optional[str] = None  # Failure reason
    retryable: bool = True  # Whether failure is retryable
    idempotency_key: Optional[str] = None
    overrides_count: int = 0
    weak_evidence_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    completed_at: Optional[datetime] = None


class RunResponse(BaseModel):
    """Response when creating/getting a run"""
    run_id: str
    status: RunState
    created_at: datetime
    is_duplicate: bool = False  # True if matched idempotency key


# Mock run storage (replace with DB in production)
MOCK_RUNS: Dict[str, Run] = {}
IDEMPOTENCY_CACHE: Dict[str, str] = {}  # key -> run_id
IDEMPOTENCY_WINDOW = timedelta(minutes=10)


def create_run(request: RunCreate) -> tuple[Run, bool]:
    """
    Create a new run with idempotency support
    Returns (run, is_duplicate)
    """
    # Check idempotency
    if request.idempotency_key:
        existing_run_id = IDEMPOTENCY_CACHE.get(request.idempotency_key)
        if existing_run_id and existing_run_id in MOCK_RUNS:
            existing_run = MOCK_RUNS[existing_run_id]
            # Check if still within window
            age = datetime.utcnow() - existing_run.created_at
            if age < IDEMPOTENCY_WINDOW:
                return existing_run, True
    
    # Create new run
    run = Run(
        workspace_id=request.workspace_id,
        agent_id=request.agent_id,
        idempotency_key=request.idempotency_key,
    )
    
    MOCK_RUNS[run.id] = run
    
    # Cache idempotency key
    if request.idempotency_key:
        IDEMPOTENCY_CACHE[request.idempotency_key] = run.id
    
    return run, False


def get_run(run_id: str) -> Optional[Run]:
    """Get run by ID"""
    return MOCK_RUNS.get(run_id)


def update_run_status(
    run_id: str,
    status: RunState,
    state: Optional[str] = None,
    confidence: Optional[ConfidenceLevel] = None,
    evidence_summary: Optional[EvidenceSummary] = None,
    overrides_count: Optional[int] = None,
    weak_evidence_count: Optional[int] = None,
    reason: Optional[str] = None,
    retryable: bool = True,
) -> Run:
    """Update run status"""
    run = MOCK_RUNS.get(run_id)
    if not run:
        raise ValueError(f"Run {run_id} not found")
    
    run.status = status
    run.updated_at = datetime.utcnow()
    
    if status in [RunState.COMPLETED, RunState.FAILED]:
        run.completed_at = datetime.utcnow()
    
    if state:
        run.state = state
    if confidence:
        run.confidence = confidence
    if evidence_summary:
        run.evidence_summary = evidence_summary
    if overrides_count is not None:
        run.overrides_count = overrides_count
    if weak_evidence_count is not None:
        run.weak_evidence_count = weak_evidence_count
    if reason:
        run.reason = reason
    run.retryable = retryable
    
    return run


def list_runs(workspace_id: str, limit: int = 50) -> List[Run]:
    """List runs for workspace"""
    runs = [r for r in MOCK_RUNS.values() if r.workspace_id == workspace_id]
    runs.sort(key=lambda r: r.created_at, reverse=True)
    return runs[:limit]
