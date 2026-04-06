"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import DataTable, { Column } from "@/components/DataTable";
import { fetchROPAList, deleteROPA } from "@/lib/api";
import { ROPARecord } from "@/types/ropa";

const columns: Column<ROPARecord>[] = [
  { key: "process_name", header: "Process Name" },
  { key: "department", header: "Department" },
  { key: "purpose", header: "Purpose" },
  { key: "legal_basis", header: "Legal Basis" },
  { key: "personal_data_types", header: "Personal Data Types" },
  { key: "retention_period", header: "Retention Period" },
  { key: "risk_level", header: "Risk Level" },
];

export default function ROPAListPage() {
  const router = useRouter();
  const [data, setData] = useState<ROPARecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const records = await fetchROPAList();
      setData(records);
    } catch {
      setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(data.map((r) => r.department)));
    return unique.sort();
  }, [data]);

  const filteredData = useMemo(() => {
    if (!departmentFilter) return data;
    return data.filter((r) => r.department === departmentFilter);
  }, [data, departmentFilter]);

  const handleEdit = (row: ROPARecord) => {
    router.push(`/ropa/${row.id}/edit`);
  };

  const handleDelete = async (row: ROPARecord) => {
    if (!window.confirm(`ต้องการลบข้อมูล "${row.process_name}" หรือไม่?`)) return;
    try {
      await deleteROPA(row.id);
      await loadData();
    } catch {
      setError("ไม่สามารถลบข้อมูลได้ กรุณาลองใหม่");
    }
  };

  if (loading) {
    return <div style={{ padding: 32 }}>กำลังโหลดข้อมูล...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: 32 }}>
        <p style={{ color: "#e00", marginBottom: 16 }}>{error}</p>
        <button
          onClick={loadData}
          style={{
            padding: "8px 20px",
            cursor: "pointer",
            border: "1px solid #0070f3",
            borderRadius: 4,
            background: "#0070f3",
            color: "#fff",
            fontSize: 14,
          }}
        >
          ลองใหม่
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>ROPA Records</h1>
        <button
          onClick={() => router.push("/ropa/create")}
          style={{
            padding: "8px 20px",
            cursor: "pointer",
            border: "none",
            borderRadius: 4,
            background: "#0070f3",
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          เพิ่มข้อมูลใหม่
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label htmlFor="department-filter" style={{ marginRight: 8, fontSize: 14 }}>
          กรองตาม Department:
        </label>
        <select
          id="department-filter"
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          style={{
            padding: "6px 12px",
            border: "1px solid #ccc",
            borderRadius: 4,
            fontSize: 14,
          }}
        >
          <option value="">ทั้งหมด</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <DataTable<ROPARecord>
        columns={columns}
        data={filteredData}
        searchable={true}
        searchKeys={["process_name", "department", "purpose"]}
        pageSize={10}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
