from fastapi import APIRouter
from ..v1 import __init__  # noqa: F401
from ...models.schemas import (
    HealthResponse,
    PatientsResponse,
    Patient,
    DemoPredictionRequest,
    DemoPredictionResponse,
)

router = APIRouter()

@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse()

@router.get("/patients", response_model=PatientsResponse)
def list_patients() -> PatientsResponse:
    demo_patients = [
        Patient(id="p-1001", name="Ava Johnson", age=67, risk_level="medium"),
        Patient(id="p-1002", name="Liam Kim", age=72, risk_level="low"),
        Patient(id="p-1003", name="Noah Patel", age=76, risk_level="high"),
    ]
    return PatientsResponse(patients=demo_patients)

@router.post("/predictions/demo", response_model=DemoPredictionResponse)
def demo_prediction(req: DemoPredictionRequest) -> DemoPredictionResponse:
    # simple deterministic mock for now
    modality = (req.modality or "").lower()
    base_score = 0.35 if modality == "speech" else 0.55 if modality == "imaging" else 0.45
    stage = "MCI" if base_score < 0.5 else "Early AD"
    explanation = (
        "This is a demo output. Replace with model inference and XAI attributions."
    )
    return DemoPredictionResponse(risk_score=round(base_score, 2), stage=stage, explanation=explanation)


