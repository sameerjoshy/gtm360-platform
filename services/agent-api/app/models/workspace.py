"""
Workspace models and validation
Enforces workspace_id on all API calls
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
import uuid


class Workspace(BaseModel):
    """Workspace model"""
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = True


class WorkspaceContext(BaseModel):
    """Workspace context for API requests"""
    workspace_id: str
    user_id: Optional[str] = None  # For future auth


# Mock workspace storage (replace with DB in production)
MOCK_WORKSPACES = {
    "test-workspace": Workspace(
        id="test-workspace",
        name="Test Workspace",
        is_active=True
    )
}


def validate_workspace(workspace_id: str) -> Workspace:
    """
    Validate workspace exists and is active
    Raises ValueError if invalid
    """
    if not workspace_id:
        raise ValueError("workspace_id is required")
    
    workspace = MOCK_WORKSPACES.get(workspace_id)
    if not workspace:
        raise ValueError(f"Workspace {workspace_id} not found")
    
    if not workspace.is_active:
        raise ValueError(f"Workspace {workspace_id} is inactive")
    
    return workspace


def get_workspace(workspace_id: str) -> Optional[Workspace]:
    """Get workspace by ID"""
    return MOCK_WORKSPACES.get(workspace_id)


def create_workspace(name: str) -> Workspace:
    """Create new workspace (for testing)"""
    workspace = Workspace(name=name)
    MOCK_WORKSPACES[workspace.id] = workspace
    return workspace
