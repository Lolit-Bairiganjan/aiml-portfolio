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
        "name": "Lolit Bairiganjan",
        "role": "AI/ML Engineer & Full-Stack Builder",
        "tagline": "N/A for now",
        "bio": "Computer Science student focused on Machine Learning and full-stack engineering, with interests in Computer Vision, predictive modelling, and AI-driven applications. I build scalable, practical solutions through strong engineering fundamentals, clean code, and continuous experimentation.",
        "education": {
            "college": "Brainware University (BWU)",
            "degree": "B.Tech in Computer Science & Engineering (AI & ML)",
            "graduation_year": 2028,
            "location": "Kolkata, Barasat",
        },
        "availability": {
            "open_to_work": True,
            "status_text": "Open to AI/ML internships & Full Stack Roles"
        },
        "skills": {
            "ai_ml": ["PyTorch", "YOLOv8", "OpenCV", "RAG", "pgvector", "ONNX"],
            "backend": ["FastAPI", "Python", "PostgreSQL", "SQLModel", "Django"],
            "frontend": ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "React.Js", "Html", "Css", "JavaScript"],
            "programming_languages": [
                "Python",
                "C/C++",
                "Java",
                "JavaScript",
                "TypeScript",
            ],
        },
        "highlight": "Smart India Hackathon (SIH) participant — built a spatio-temporal flood forecasting pipeline",
        "links": {
            "github": "https://github.com/Lolit-Bairiganjan?tab=overview&from=2026-12-01&to=2026-12-13",
            "linkedin": "https://www.linkedin.com/in/lolit-bairiganjan-332038283",
            "leetcode": "https://leetcode.com/u/MalevolentExpansion-RECURSIONN/",
            "email": "wolfrainegaming.you@gmail.com",
        },
    }

@app.get("/projects")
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
