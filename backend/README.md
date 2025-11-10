# NeuroSense Backend (FastAPI)

Run a lightweight API that serves health checks, demo predictions, and patient lists, with CORS enabled for the frontend.

## Quickstart

1) Install dependencies:
```bash
pip install -r backend/requirements.txt
```

2) Run the server (default `http://127.0.0.1:8000`):
```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

3) Open API docs:
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## Environment
Copy `.env.example` to `.env` and adjust values as needed.

## Structure
```
backend/
  app/
    api/
      v1/
        __init__.py
        routes.py
      __init__.py
    core/
      config.py
    models/
      schemas.py
    __init__.py
    main.py
  requirements.txt
  README.md
  .env.example
```


