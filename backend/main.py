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

SAMPLE_PROJECTS = [
    {
        "id": 1,
        "title": "RAG Portfolio Assistant",
        "category": "Generative AI",
        "primary_tech": "FastAPI",
        "stack": ["FastAPI", "PostgreSQL", "pgvector", "Next.js"],
        "summary": "Semantic search and SSE streaming chatbot grounded in personal project docs.",
        "featured": True,
    },
    {
        "id": 2,
        "title": "Edge Defect Detection System",
        "category": "Computer Vision",
        "primary_tech": "PyTorch",
        "stack": ["PyTorch", "YOLOv8", "OpenCV", "ONNX"],
        "summary": "Real-time industrial surface inspection pipeline optimized for edge inference.",
        "featured": True,
    },
    {
        "id": 3,
        "title": "Smart India Hackathon Flood Forecaster",
        "category": "Time-Series ML",
        "primary_tech": "PyTorch",
        "stack": ["PyTorch", "Pandas", "FastAPI", "GeoPandas"],
        "summary": "Spatio-temporal rainfall and river-level forecasting model built for SIH.",
        "featured": True,
    },
    {
        "id": 4,
        "title": "Interactive 3D Neural Visualizer",
        "category": "Creative Web",
        "primary_tech": "Next.js",
        "stack": ["Next.js", "Three.js", "React Three Fiber", "Tailwind CSS"],
        "summary": "Browser-based 3D scene exploring transformer attention heads interactively.",
        "featured": False,
    },
]

@app.get("/")
async def root_view():
    return {
        "name": "portfolio-website",
    }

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

@app.get("/projects/")
async def get_project(tech: str | None = None, limit: int = 10):
    return_dict = {"items": []}

    if tech:
        return_dict["items"] = [
            projects for projects in SAMPLE_PROJECTS
            if projects["primary_tech"].lower() == tech.lower()
        ]

    else:
        return_dict["items"] = SAMPLE_PROJECTS

    return_dict["items"] = return_dict["items"][: limit]
    return return_dict
