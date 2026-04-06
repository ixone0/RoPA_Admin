"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import ReusableForm, { FieldConfig } from "@/components/ReusableForm";
import { createROPA } from "@/lib/api";
import { ROPACreate } from "@/types/ropa";

const ropaFields: FieldConfig[] = [
  { name: "process_name", label: "Process Name", type: "text", required: true },
  { name: "department", label: "Department", type: "text", required: true },
  { name: "purpose", label: "Purpose", type: "textarea", required: true },
  { name: "legal_basis", label: "Legal Basis", type: "text", required: true },
  {
    name: "personal_data_types",
    label: "Personal Data Types",
    type: "textarea",
    required: true,
  },
  { name: "retention_period", label: "Retention Period", type: "text", required: true },
  {
    name: "risk_level",
    label: "Risk Level",
    type: "select",
    required: true,
    options: [
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" },
    ],
  },
];

export default function ROPACreatePage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: Record<string, string | number>) => {
    setError(null);
    try {
      await createROPA(data as unknown as ROPACreate);
      router.push("/ropa");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาลองใหม่"
      );
    }
  };

  return (
    <div style={{ padding: 32, maxWidth: 640 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 24 }}>เพิ่มข้อมูล ROPA</h1>
        <a
          href="/ropa"
          onClick={(e) => {
            e.preventDefault();
            router.push("/ropa");
          }}
          style={{
            padding: "8px 20px",
            cursor: "pointer",
            border: "1px solid #ccc",
            borderRadius: 4,
            background: "#fff",
            color: "#333",
            fontSize: 14,
            textDecoration: "none",
          }}
        >
          ยกเลิก
        </a>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            padding: "12px 16px",
            marginBottom: 16,
            background: "#fef2f2",
            border: "1px solid #fecaca",
            borderRadius: 4,
            color: "#e00",
            fontSize: 14,
          }}
        >
          {error}
        </div>
      )}

      <ReusableForm
        fields={ropaFields}
        onSubmit={handleSubmit}
        submitLabel="บันทึก"
      />
    </div>
  );
}
