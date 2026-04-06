from datetime import datetime
from typing import List

from fastapi import APIRouter, HTTPException

from database import get_db
from models import ROPACreate, ROPARecord, ROPAUpdate

router = APIRouter(prefix="/api/ropa", tags=["ropa"])


@router.get("", response_model=List[ROPARecord])
def list_ropa():
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM ropa").fetchall()
        return [dict(row) for row in rows]


@router.get("/{ropa_id}", response_model=ROPARecord)
def get_ropa(ropa_id: int):
    with get_db() as conn:
        row = conn.execute("SELECT * FROM ropa WHERE id = ?", (ropa_id,)).fetchone()
        if row is None:
            raise HTTPException(status_code=404, detail="ROPA record not found")
        return dict(row)


@router.post("", response_model=ROPARecord, status_code=201)
def create_ropa(ropa: ROPACreate):
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.execute(
            """
            INSERT INTO ropa (process_name, department, purpose, legal_basis,
                              personal_data_types, retention_period, risk_level,
                              created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                ropa.process_name,
                ropa.department,
                ropa.purpose,
                ropa.legal_basis,
                ropa.personal_data_types,
                ropa.retention_period,
                ropa.risk_level,
                now,
                now,
            ),
        )
        new_id = cursor.lastrowid
        row = conn.execute("SELECT * FROM ropa WHERE id = ?", (new_id,)).fetchone()
        return dict(row)


@router.put("/{ropa_id}", response_model=ROPARecord)
def update_ropa(ropa_id: int, ropa: ROPAUpdate):
    with get_db() as conn:
        existing = conn.execute(
            "SELECT * FROM ropa WHERE id = ?", (ropa_id,)
        ).fetchone()
        if existing is None:
            raise HTTPException(status_code=404, detail="ROPA record not found")

        update_data = ropa.model_dump(exclude_none=True)
        if not update_data:
            return dict(existing)

        update_data["updated_at"] = datetime.utcnow().isoformat()

        set_clause = ", ".join(f"{key} = ?" for key in update_data)
        values = list(update_data.values())
        values.append(ropa_id)

        conn.execute(
            f"UPDATE ropa SET {set_clause} WHERE id = ?",
            values,
        )

        row = conn.execute("SELECT * FROM ropa WHERE id = ?", (ropa_id,)).fetchone()
        return dict(row)


@router.delete("/{ropa_id}")
def delete_ropa(ropa_id: int):
    with get_db() as conn:
        existing = conn.execute(
            "SELECT * FROM ropa WHERE id = ?", (ropa_id,)
        ).fetchone()
        if existing is None:
            raise HTTPException(status_code=404, detail="ROPA record not found")

        conn.execute("DELETE FROM ropa WHERE id = ?", (ropa_id,))
        return {"message": "ROPA record deleted successfully"}
