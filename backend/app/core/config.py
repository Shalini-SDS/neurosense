from typing import List
import os

def get_cors_origins() -> List[str]:
    env_value = os.getenv("BACKEND_CORS_ORIGINS", "http://localhost:3000")
    # allow comma-separated values
    return [origin.strip() for origin in env_value.split(",") if origin.strip()]


