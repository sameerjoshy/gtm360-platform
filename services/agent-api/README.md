# GTM360 Platform - Agent API

Backend service for GTM360 autonomous agents.

## Phase 1: Foundation Complete ✅

### Features Implemented
- ✅ Workspace validation (mandatory `workspace_id`)
- ✅ Idempotent run creation (`idempotency_key` support)
- ✅ Run lifecycle (queued → running → completed/failed)
- ✅ Structured evidence summary
- ✅ Retryable failure handling

### API Endpoints

#### Create Run
```bash
POST /runs
{
  "workspace_id": "test-workspace",
  "agent_id": "researcher",
  "idempotency_key": "optional-uuid",
  "inputs": {}
}
```

#### Get Run Status
```bash
GET /runs/{run_id}
```

#### List Runs
```bash
GET /runs?workspace_id=test-workspace&limit=50
```

## Running the API

```bash
# Install dependencies
pip install -r requirements.txt

# Start server
uvicorn app.main:app --reload

# API will be available at http://localhost:8000
# Docs at http://localhost:8000/docs
```

## Running Smoke Test

```bash
# Make sure API is running first
python test_smoke.py
```

### Smoke Test Validates:
1. ✅ Workspace validation (rejects invalid workspaces)
2. ✅ Idempotency (same key returns same run)
3. ✅ Run lifecycle (queued → completed with evidence)
4. ✅ Failure handling (retryable flag + reason)
5. ✅ List runs (workspace filtering)

## Next Steps

Phase 1 complete. Ready for Phase 2: UI Templates.
