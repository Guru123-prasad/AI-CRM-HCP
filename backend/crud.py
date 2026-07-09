from sqlalchemy.orm import Session

from models import Interaction


def create_interaction(db: Session, data: dict):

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


def get_interactions(db: Session):

    return db.query(Interaction).all()


def delete_interaction(db: Session, id: int):

    interaction = db.query(Interaction).filter(
        Interaction.id == id
    ).first()

    if interaction:

        db.delete(interaction)
        db.commit()

    return interaction
