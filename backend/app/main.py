from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.autocorrect import router

app = FastAPI(
    title="AI Autocorrect API"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(router)

@app.get("/")
def home():

    return {
        "message": "AI Autocorrect Backend Running"
    }