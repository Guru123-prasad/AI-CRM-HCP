from dotenv import load_dotenv
import os

from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import SessionLocal, engine
from models import Base, Interaction
from crud import create_interaction, get_interactions
from langgraph_agent import crm_graph

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI CRM Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@app.get("/")
def home():

    return {
        "message": "AI CRM Backend Running"
    }


@app.post("/save")
def save_interaction(
    data: dict,
    db: Session = Depends(get_db)
):

    interaction = create_interaction(db, data)

    return {
        "message": "Interaction Saved Successfully",
        "id": interaction.id
    }


@app.get("/history")
def history(db: Session = Depends(get_db)):

    return get_interactions(db)


@app.get("/followups")
def followups(db: Session = Depends(get_db)):

    return get_interactions(db)


@app.post("/summary")
def generate_summary(data: dict):

    result = crm_graph.invoke(
        {
            "task": "summary",
            "text": data["text"]
        }
    )

    return {
        "summary": result["result"]
    }


@app.post("/ai-followup")
def generate_followup(data: dict):

    result = crm_graph.invoke(
        {
            "task": "followup",
            "text": data["text"]
        }
    )

    return {
        "followup": result["result"]
    }


@app.delete("/delete/{id}")
def delete_interaction(
    id: int,
    db: Session = Depends(get_db)
):

    interaction = db.query(Interaction).filter(
        Interaction.id == id
    ).first()

    if interaction is None:

        return {
            "message": "Interaction not found"
        }

    db.delete(interaction)
    db.commit()

    return {
        "message": "Interaction Deleted Successfully"
    }


@app.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):

    interactions = get_interactions(db)

    total_interactions = len(interactions)

    doctors = set()

    for item in interactions:

        if item.doctor:

            doctors.add(item.doctor)

    return {
        "total_doctors": len(doctors),
        "total_interactions": total_interactions,
        "total_followups": total_interactions,
        "ai_summaries": total_interactions
    }
