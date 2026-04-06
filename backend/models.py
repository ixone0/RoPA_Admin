from pydantic import BaseModel, field_validator
from datetime import datetime
from typing import Optional


class ROPACreate(BaseModel):
    process_name: str
    department: str
    purpose: str
    legal_basis: str
    personal_data_types: str
    retention_period: str
    risk_level: str

    @field_validator("risk_level")
    @classmethod
    def validate_risk_level(cls, v: str) -> str:
        allowed = ("low", "medium", "high")
        if v not in allowed:
            raise ValueError("risk_level must be low, medium, or high")
        return v


class ROPAUpdate(BaseModel):
    process_name: Optional[str] = None
    department: Optional[str] = None
    purpose: Optional[str] = None
    legal_basis: Optional[str] = None
    personal_data_types: Optional[str] = None
    retention_period: Optional[str] = None
    risk_level: Optional[str] = None

    @field_validator("risk_level")
    @classmethod
    def validate_risk_level(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            allowed = ("low", "medium", "high")
            if v not in allowed:
                raise ValueError("risk_level must be low, medium, or high")
        return v


class ROPARecord(ROPACreate):
    id: int
    created_at: datetime
    updated_at: datetime
