"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import ReusableForm, { FieldConfig } from "@/components/ReusableForm";
import { fetchROPAById, updateROPA } from "@/lib/api";
import { ROPARecord, ROPAUpdate } from "@/types/ropa";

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

export default function ROPAEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);

  const [record, setRecord] = useState<ROPARecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isNaN(id)) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    fetchROPAById(id)
      .then((data) => {
        setRecord(data);
      })
      .catch((err) => {
        if (err instanceof Error && err.message.includes("404")) {
          setNotFound(true);
        } else {
          setError(
            err instanceof Error
              ? err.message
              : "เกิดข้อผิดพลาดในการโหลดข้อมูล"
          );
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (data: Record<string, string | number>) => {
    setError(null);
    try {
      await updateROPA(id, data as unknown as ROPAUpdate);
      router.push("/ropa");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาลองใหม่"
      );
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 32 }}>
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div style={{ padding: 32 }}>
        <p>ไม่พบข้อมูลที่ต้องการ</p>
        <a
          href="/ropa"
          onClick={(e) => {
            e.preventDefault();
            router.push("/ropa");
          }}
          style={{ color: "#0070f3", textDecoration: "underline" }}
        >
          กลับไปหน้ารายการ
        </a>
      </div>
    );
  }

  const initialValues: Record<string, string | number> = record
    ? {
        process_name: record.process_name,
        department: record.department,
        purpose: record.purpose,
        legal_basis: record.legal_basis,
        personal_data_types: record.personal_data_types,
        retention_period: record.retention_period,
        risk_level: record.risk_level,
      }
    : {};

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
        <h1 style={{ margin: 0, fontSize: 24 }}>แก้ไขข้อมูล ROPA</h1>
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
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitLabel="บันทึก"
      />
    </div>
  );
}
