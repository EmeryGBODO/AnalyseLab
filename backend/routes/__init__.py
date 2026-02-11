from fastapi import APIRouter

from .datasets import router as datasets_router

# Root router
root_router = APIRouter()

@root_router.get("/")
async def root():
    return {"message": "File Upload API", "version": "1.0.0"}

# Combine all routers
def get_routers():
    """Returns list of all application routers"""
    return [
        root_router,
        datasets_router,
    ]
