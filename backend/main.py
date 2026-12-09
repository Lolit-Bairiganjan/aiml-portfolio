from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="aiml-portfolio")
origin = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origin,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {
        "status": "ok",
        "service": "aiml-portfolio-backend",
    }

@app.get("/about")
async def about_check():
    return {
        "Name": "Lolit Bairiganjan",
        "College": "Brainware University (BWU)",
    }

