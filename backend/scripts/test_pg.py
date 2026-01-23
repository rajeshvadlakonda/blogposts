from app.db.session import SessionLocal
from app.models.content import Content
import uuid

db = SessionLocal()

content = Content(
    id=uuid.uuid4(),
    status="draft"
)

db.add(content)
db.commit()

print("Insert content",content.id)

db.close();