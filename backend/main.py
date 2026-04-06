from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import init_db
from routers.ropa import router as ropa_router

app = FastAPI(title="ROPA Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ropa_router)


@app.on_event("startup")
def on_startup():
    init_db()
