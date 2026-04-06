export interface ROPARecord {
  id: number;
  process_name: string;
  department: string;
  purpose: string;
  legal_basis: string;
  personal_data_types: string;
  retention_period: string;
  risk_level: string;
  created_at: string;
  updated_at: string;
}

export type ROPACreate = Omit<ROPARecord, "id" | "created_at" | "updated_at">;
export type ROPAUpdate = Partial<ROPACreate>;
