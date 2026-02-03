"""
Phase 1 Smoke Test
Tests workspace validation and idempotent run system
"""
import requests
import time
import uuid
import json

BASE_URL = "http://localhost:8000"


def test_workspace_validation():
    """Test 1: Workspace validation"""
    print("\n=== Test 1: Workspace Validation ===")
    
    # Should fail with missing workspace_id
    response = requests.post(
        f"{BASE_URL}/runs",
        json={
            "agent_id": "researcher",
        }
    )
    assert response.status_code == 422, "Should fail without workspace_id"
    print("✓ Rejects missing workspace_id")
    
    # Should fail with invalid workspace_id
    response = requests.post(
        f"{BASE_URL}/runs",
        json={
            "workspace_id": "invalid-workspace",
            "agent_id": "researcher",
        }
    )
    assert response.status_code == 400, "Should fail with invalid workspace"
    print("✓ Rejects invalid workspace_id")
    
    # Should succeed with valid workspace_id
    response = requests.post(
        f"{BASE_URL}/runs",
        json={
            "workspace_id": "test-workspace",
            "agent_id": "researcher",
        }
    )
    assert response.status_code == 200, "Should succeed with valid workspace"
    print("✓ Accepts valid workspace_id")
    
    return response.json()["run_id"]


def test_idempotency():
    """Test 2: Idempotency"""
    print("\n=== Test 2: Idempotency ===")
    
    idempotency_key = str(uuid.uuid4())
    
    # First request
    response1 = requests.post(
        f"{BASE_URL}/runs",
        json={
            "workspace_id": "test-workspace",
            "agent_id": "researcher",
            "idempotency_key": idempotency_key,
        }
    )
    assert response1.status_code == 200
    data1 = response1.json()
    assert data1["is_duplicate"] == False
    run_id_1 = data1["run_id"]
    print(f"✓ First request created run: {run_id_1}")
    
    # Second request with same key
    response2 = requests.post(
        f"{BASE_URL}/runs",
        json={
            "workspace_id": "test-workspace",
            "agent_id": "researcher",
            "idempotency_key": idempotency_key,
        }
    )
    assert response2.status_code == 200
    data2 = response2.json()
    assert data2["is_duplicate"] == True
    assert data2["run_id"] == run_id_1
    print(f"✓ Second request returned same run: {run_id_1}")
    
    return run_id_1


def test_run_lifecycle():
    """Test 3: Run lifecycle"""
    print("\n=== Test 3: Run Lifecycle ===")
    
    # Create run
    response = requests.post(
        f"{BASE_URL}/runs",
        json={
            "workspace_id": "test-workspace",
            "agent_id": "researcher",
            "idempotency_key": str(uuid.uuid4()),
        }
    )
    run_id = response.json()["run_id"]
    print(f"✓ Created run: {run_id}")
    
    # Check initial status
    response = requests.get(f"{BASE_URL}/runs/{run_id}")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "queued"
    print("✓ Initial status: queued")
    
    # Simulate completion
    response = requests.post(
        f"{BASE_URL}/runs/{run_id}/simulate-completion",
        params={"success": True}
    )
    assert response.status_code == 200
    data = response.json()
    
    # Verify completion payload
    assert data["status"] == "completed"
    assert data["state"] is not None
    assert data["confidence"] in ["low", "medium", "high"]
    assert data["evidence_summary"] is not None
    
    evidence = data["evidence_summary"]
    assert "sources_used" in evidence
    assert "signals_processed" in evidence
    assert "confidence_factors" in evidence
    assert "gaps" in evidence
    
    print("✓ Completed with state:", data["state"])
    print("✓ Confidence:", data["confidence"])
    print("✓ Evidence summary:", json.dumps(evidence, indent=2))
    
    return run_id


def test_failure_handling():
    """Test 4: Failure handling"""
    print("\n=== Test 4: Failure Handling ===")
    
    # Create run
    response = requests.post(
        f"{BASE_URL}/runs",
        json={
            "workspace_id": "test-workspace",
            "agent_id": "researcher",
            "idempotency_key": str(uuid.uuid4()),
        }
    )
    run_id = response.json()["run_id"]
    
    # Simulate failure
    response = requests.post(
        f"{BASE_URL}/runs/{run_id}/simulate-completion",
        params={"success": False}
    )
    assert response.status_code == 200
    data = response.json()
    
    # Verify failure payload
    assert data["status"] == "failed"
    assert data["reason"] is not None
    assert "retryable" in data
    
    print("✓ Failed with reason:", data["reason"])
    print("✓ Retryable:", data["retryable"])
    
    return run_id


def test_list_runs():
    """Test 5: List runs"""
    print("\n=== Test 5: List Runs ===")
    
    response = requests.get(
        f"{BASE_URL}/runs",
        params={"workspace_id": "test-workspace", "limit": 10}
    )
    assert response.status_code == 200
    runs = response.json()
    assert isinstance(runs, list)
    assert len(runs) > 0
    print(f"✓ Listed {len(runs)} runs")
    
    return runs


if __name__ == "__main__":
    print("=" * 60)
    print("GTM360 Platform - Phase 1 Smoke Test")
    print("=" * 60)
    
    try:
        # Run all tests
        test_workspace_validation()
        test_idempotency()
        test_run_lifecycle()
        test_failure_handling()
        test_list_runs()
        
        print("\n" + "=" * 60)
        print("✅ ALL TESTS PASSED - Phase 1 smoke test complete!")
        print("=" * 60)
        print("\nReady to proceed to Phase 2: Templates")
        
    except AssertionError as e:
        print(f"\n❌ TEST FAILED: {e}")
        exit(1)
    except requests.exceptions.ConnectionError:
        print("\n❌ Cannot connect to API. Make sure server is running:")
        print("   cd services/agent-api && uvicorn app.main:app --reload")
        exit(1)
    except Exception as e:
        print(f"\n❌ UNEXPECTED ERROR: {e}")
        exit(1)
