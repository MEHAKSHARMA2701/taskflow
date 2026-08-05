"""TaskFlow API entrypoint."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import models
from .database import Base, engine
from .routers import auth, tasks

Base.metadata.create_all(bind=engine)

app = FastAPI(title="TaskFlow API", version="0.1.0")

# Allow the React frontend (local dev + deployed Vercel app) to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "https://taskflow-mehak.vercel.app",  # replace with your actual Vercel URL once deployed
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",  # covers preview deployments too
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(tasks.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}