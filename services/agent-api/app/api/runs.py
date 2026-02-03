"""
Run API endpoints
Implements idempotent run creation and status polling
"""
from fastapi import APIRouter, HTTPException, Depends
from typing import List
from app.models.run import (
    Run,
    RunCreate,
    RunResponse,
    RunState,
    ConfidenceLevel,
    EvidenceSummary,
    create_run,
    get_run,
    update_run_status,
    list_runs,
)
from app.models.workspace import validate_workspace

router = APIRouter(prefix="/runs", tags=["runs"])


@router.post("", response_model=RunResponse)
async def create_agent_run(request: RunCreate):
    """
    Create a new agent run with idempotency support
    
    - workspace_id: Required workspace context
    - agent_id: Agent to run (e.g., "researcher")
    - idempotency_key: Optional client-generated UUID to prevent duplicates
    - inputs: Optional agent-specific inputs
    
    Returns run_id and status. If idempotency_key matches existing run
    within 10-minute window, returns existing run with is_duplicate=true.
    """
    # Validate workspace
    try:
        validate_workspace(request.workspace_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    
    # Create run (with idempotency check)
    run, is_duplicate = create_run(request)
    
    return RunResponse(
        run_id=run.id,
        status=run.status,
        created_at=run.created_at,
        is_duplicate=is_duplicate,
    )


@router.get("/{run_id}", response_model=Run)
async def get_agent_run(run_id: str):
    """
    Get run status and results
    
    Poll this endpoint to track run progress:
    - queued → running → completed/failed
    
    Completed runs include:
    - state: Domain-specific state
    - confidence: low/medium/high
    - evidence_summary: Structured evidence data
    
    Failed runs include:
    - reason: Human-readable error
    - retryable: Whether retry will help
    """
    run = get_run(run_id)
    if not run:
        raise HTTPException(status_code=404, detail=f"Run {run_id} not found")
    
    return run


@router.get("", response_model=List[Run])
async def list_agent_runs(workspace_id: str, limit: int = 50):
    """
    List recent runs for workspace
    
    - workspace_id: Required workspace filter
    - limit: Max runs to return (default 50)
    
    Returns runs sorted by created_at (newest first)
    """
    # Validate workspace
    try:
        validate_workspace(workspace_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    
    return list_runs(workspace_id, limit)


@router.post("/{run_id}/simulate-completion")
async def simulate_run_completion(run_id: str, success: bool = True):
    """
    TESTING ONLY: Simulate run completion for smoke test
    
    This endpoint will be removed in production.
    Used to test run lifecycle without actual agent execution.
    """
    run = get_run(run_id)
    if not run:
        raise HTTPException(status_code=404, detail=f"Run {run_id} not found")
    
    if success:
        # Simulate successful completion
        evidence = EvidenceSummary(
            sources_used=3,
            signals_processed=12,
            confidence_factors=["recent activity", "strong signal match"],
            gaps=["missing crm stage timestamps"],
        )
        
        updated_run = update_run_status(
            run_id=run_id,
            status=RunState.COMPLETED,
            state="plateau-risk",
            confidence=ConfidenceLevel.MEDIUM,
            evidence_summary=evidence,
        )
    else:
        # Simulate failure
        updated_run = update_run_status(
            run_id=run_id,
            status=RunState.FAILED,
            reason="Missing API credentials",
            retryable=False,
        )
    
    return updated_run
