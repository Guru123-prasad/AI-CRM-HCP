from sqlalchemy.orm import Session
from models import Interaction
from ai_agent import generate_summary


def log_interaction(db: Session, data: dict):

    interaction = Interaction(
        doctor=data["doctor"],
        hospital=data["hospital"],
        date=data["date"],
        product=data["product"],
        discussion=data["discussion"]
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return interaction


def edit_interaction(db: Session, id: int, data: dict):

    interaction = db.query(Interaction).filter(
        Interaction.id == id
    ).first()

    if interaction is None:
        return None

    interaction.doctor = data["doctor"]
    interaction.hospital = data["hospital"]
    interaction.date = data["date"]
    interaction.product = data["product"]
    interaction.discussion = data["discussion"]

    db.commit()

    return interaction


def history_tool(db: Session):

    return db.query(Interaction).all()


def summary_tool(text: str):

    return generate_summary(text)


def followup_tool(text: str):

    prompt = f"""
You are a pharmaceutical CRM assistant.

Read this meeting:

{text}

Generate:

1. Follow-up date
2. Next Action
3. Priority
"""

    return generate_summary(prompt)