import uuid  
import markdown
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from app.models.content import Content,ContentVersion


def create_draft(db: Session, data):
    content= Content(
        id=uuid.uuid4(),
        status="draft",
    )
    db.add(content)
    db.flush()

    version = ContentVersion(
        id=uuid.uuid4(),
        content_id=content.id,
        title=data.title,
        body=data.body,
        slug=data.slug,
    )
    db.add(version)
    db.flush()

    content.current_version_id = version.id
    db.commit()

    return content

def publish_post(db:Session, content_id):
    content = db.get(Content, content_id)
    if not content:
        raise ValueError("Content not found")

    content.status="published"
    db.commit()
    
    return content

def get_post_by_slug(db:Session, slug:str):
    try:
        
        version = (
            db.query(ContentVersion)
                .join(Content, Content.id == ContentVersion.content_id)
                .filter(
                    ContentVersion.slug==slug,
                    Content.status == 'published',
                )
                .first()
        )
    except SQLAlchemyError:
        raise
        

    if not version:
        return None


    return{
        "title": version.title,
        "slug": version.slug,
        "body": version.body,  
        "created_at": version.created_at,
        "tags": version.tags or [],
    }

def list_published_posts(db: Session):
    rows = (
        db.query(
            ContentVersion.title,
            ContentVersion.slug,
            ContentVersion.created_at,
            ContentVersion.tags,
        )
        .join(Content, Content.id == ContentVersion.content_id)
        .filter(Content.status == "published")
        .order_by(ContentVersion.created_at.desc())
        .all()
    )

    return [
        {
            "title": row.title,
            "slug": row.slug,
            "date": row.created_at.date().isoformat(),
            "tags": row.tags or [],
        }
        for row in rows
    ]    