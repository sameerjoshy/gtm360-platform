"""
FastAPI main application
GTM360 Agent API
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.runs import router as runs_router

app = FastAPI(
    title="GTM360 Agent API",
    description="Backend API for GTM360 autonomous agents",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure properly in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(runs_router)


@app.get("/")
async def root():
    """Health check"""
    return {
        "service": "GTM360 Agent API",
        "status": "running",
        "version": "1.0.0",
    }


@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy"}
