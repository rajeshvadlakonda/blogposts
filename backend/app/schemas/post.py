from pydantic import BaseModel
from uuid import UUID

class PostDraftCreate(BaseModel):
    title:str
    slug:str
    body:str

class PostResponse(BaseModel):
    title:str
    slug:str
    html:str