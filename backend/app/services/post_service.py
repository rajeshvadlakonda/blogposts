import uuid  
import markdown
from sqlalchemy.orm import Session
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
    version = (
        db.query(ContentVersion)
            .join(Content, Content.id == ContentVersion.content_id)
            .filter(
                ContentVersion.slug==slug,
                Content.status == 'published',
            )
            .first()
    )

    if not version:
        return None

    html=markdown.markdown(version.body)

    return{
        "title": version.title,
        "slug": version.slug,
        "html": html,
    }