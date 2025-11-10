from pydantic import BaseModel, Field
from typing import Optional, List

class HealthResponse(BaseModel):
    status: str = "ok"
    service: str = "neurosense-backend"
    version: str = "0.1.0"

class Patient(BaseModel):
    id: str
    name: str
    age: int
    risk_level: str = Field(description="low|medium|high")

class PatientsResponse(BaseModel):
    patients: List[Patient]

class DemoPredictionRequest(BaseModel):
    modality: str = Field(description="e.g., speech|imaging|cognitive")
    sample_id: Optional[str] = None

class DemoPredictionResponse(BaseModel):
    risk_score: float = Field(ge=0.0, le=1.0)
    stage: str
    explanation: str


