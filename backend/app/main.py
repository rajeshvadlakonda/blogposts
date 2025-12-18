from fastapi import FastAPI
from app.db.session import SessionLocal

from app.api.posts import router as post_router
app= FastAPI(title="Blog Platform API")

app.include_router(post_router)

@app.get("/health")
def health():
        return {"status":"ok"}


def get_db():
        db = SessionLocal()
        try:
                yield db
        finally:
                db.close()
