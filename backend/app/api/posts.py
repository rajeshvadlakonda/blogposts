from fastapi import APIRouter, Depends, HTTPException
from uuid import UUID
from sqlalchemy.orm import Session

from app.schemas.post import PostDraftCreate,PostResponse

from app.services.post_service import (
    create_draft,
    publish_post,
    get_post_by_slug
)
# from app.main import get_db
from app.db.deps import get_db
router = APIRouter( prefix="/api/posts", tags=["posts"] )

@router.post("/draft")
def create_post_draft (
    payload:PostDraftCreate,
    db: Session = Depends(get_db),
):
    content = create_draft(db, payload)
    return { "id":content.id}

@router.post("/{content_id}/publish")
def publish(content_id: UUID,db:Session=Depends(get_db)):
    try:
        publish_post(db, content_id)
        return { "status":"published" }
    except:
        raise HTTPException(status_code=404, detail="Page not found")

@router.get("/{slug}", response_model=PostResponse)
def read_post(slug: str, db:Session=Depends(get_db)):
    post = get_post_by_slug(db, slug)
    if not post:
        raise HTTPException(status_code=404, detail="Past not found")
    return post



