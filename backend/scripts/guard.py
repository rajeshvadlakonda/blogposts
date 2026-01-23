import os 

ENV = os.getenv("ENV", "local")

def ensure_not_prod():
	if ENV == "prod":
		raise RuntimeError("Write operation blocked")

