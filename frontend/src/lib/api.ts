import { ROPARecord, ROPACreate, ROPAUpdate } from "@/types/ropa";

const API_BASE = "/api/ropa";

export async function fetchROPAList(): Promise<ROPARecord[]> {
  const res = await fetch(API_BASE);
  if (!res.ok) {
    throw new Error(`Failed to fetch ROPA list: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function fetchROPAById(id: number): Promise<ROPARecord> {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ROPA record ${id}: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function createROPA(data: ROPACreate): Promise<ROPARecord> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error(`Failed to create ROPA record: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function updateROPA(id: number, data: ROPAUpdate): Promise<ROPARecord> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error(`Failed to update ROPA record ${id}: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function deleteROPA(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error(`Failed to delete ROPA record ${id}: ${res.status} ${res.statusText}`);
  }
}
