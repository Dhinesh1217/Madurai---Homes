from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session

from .database import Base, SessionLocal, engine, get_db
from .models import Location, Property, PropertyCategory
from .schemas import PropertyCreate, PropertyOut

Base.metadata.create_all(bind=engine)


def seed_demo_data(db: Session) -> None:
    if db.scalar(select(PropertyCategory).limit(1)) is None:
        db.add_all([
            PropertyCategory(name="Land", slug="land"),
            PropertyCategory(name="Flat", slug="flats-apartments"),
            PropertyCategory(name="Villa", slug="villas-independent-houses"),
            PropertyCategory(name="Plot", slug="residential-plots"),
            PropertyCategory(name="Commercial", slug="commercial-properties"),
        ])
    if db.scalar(select(Location).limit(1)) is None:
        db.add_all([Location(name=name) for name in [
            "Anna Nagar", "K.K. Nagar", "Tallakulam", "Thirunagar", "Goripalayam",
            "Mattuthavani", "Avaniyapuram", "Othakadai", "Teppakulam", "Villapuram",
            "S.S. Colony", "Iyer Bungalow",
        ]])
    db.commit()

app = FastAPI(
    title="MaduraiHomes API",
    description="REST API for the MaduraiHomes real estate platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    db = SessionLocal()
    try:
        seed_demo_data(db)
    finally:
        db.close()


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "maduraihomes"}


@app.get("/api/categories")
def categories(db: Session = Depends(get_db)):
    items = db.scalars(select(PropertyCategory).order_by(PropertyCategory.name)).all()
    return [{"id": item.id, "name": item.name, "slug": item.slug} for item in items]


@app.get("/api/locations")
def locations(db: Session = Depends(get_db)):
    items = db.scalars(select(Location).where(Location.is_active == True).order_by(Location.name)).all()
    return [{"id": item.id, "name": item.name} for item in items]


@app.get("/api/properties", response_model=list[PropertyOut])
def list_properties(
    category_id: int | None = Query(default=None),
    location_id: int | None = Query(default=None),
    sort: str = Query(default="newest", pattern="^(newest|price_asc|price_desc|featured)$"),
    db: Session = Depends(get_db),
):
    statement = select(Property).where(Property.is_available == True)
    if category_id:
        statement = statement.where(Property.category_id == category_id)
    if location_id:
        statement = statement.where(Property.location_id == location_id)
    if sort == "price_asc":
        statement = statement.order_by(Property.price.asc())
    elif sort == "price_desc":
        statement = statement.order_by(Property.price.desc())
    elif sort == "featured":
        statement = statement.order_by(Property.is_featured.desc(), Property.created_at.desc())
    else:
        statement = statement.order_by(Property.created_at.desc())
    return db.scalars(statement).all()


@app.get("/api/properties/{property_id}", response_model=PropertyOut)
def get_property(property_id: int, db: Session = Depends(get_db)):
    item = db.get(Property, property_id)
    if not item:
        raise HTTPException(status_code=404, detail="Property not found")
    return item


@app.post("/api/properties", response_model=PropertyOut, status_code=201)
def create_property(payload: PropertyCreate, db: Session = Depends(get_db)):
    if not db.get(PropertyCategory, payload.category_id):
        raise HTTPException(status_code=400, detail="Invalid property category")
    if not db.get(Location, payload.location_id):
        raise HTTPException(status_code=400, detail="Invalid location")
    item = Property(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item
