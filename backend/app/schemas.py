from pydantic import BaseModel, Field


class PropertyCreate(BaseModel):
    title: str = Field(min_length=3, max_length=180)
    listing_type: str = Field(pattern="^(sale|rent)$")
    category_id: int = Field(gt=0)
    location_id: int = Field(gt=0)
    price: float = Field(gt=0)
    area_sqft: float | None = Field(default=None, gt=0)
    description: str | None = Field(default=None, max_length=5000)
    is_featured: bool = False
    is_verified: bool = False


class PropertyOut(PropertyCreate):
    id: int
    is_available: bool = True
