from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes import get_routers

app = FastAPI(title="File Upload API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include all routers
for router in get_routers():
    app.include_router(router)

@app.on_event("startup")
async def on_startup():
    pass
