from pydantic import BaseModel
from uuid import UUID
from datetime import datetime

class PostDraftCreate(BaseModel):
    title:str
    slug:str
    body:str

class PostResponse(BaseModel):
    title: str
    slug: str
    body: str
    created_at: datetime
    tags: list[str]

PostResponse.model_rebuild()
    