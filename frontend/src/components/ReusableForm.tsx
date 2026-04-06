"use client";

import React, { useState } from "react";

export interface FieldConfig {
  name: string;
  label: string;
  type: "text" | "select" | "textarea" | "number";
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
}

interface ReusableFormProps {
  fields: FieldConfig[];
  initialValues?: Record<string, string | number>;
  onSubmit: (data: Record<string, string | number>) => void;
  submitLabel?: string;
}

export default function ReusableForm({
  fields,
  initialValues,
  onSubmit,
  submitLabel = "บันทึก",
}: ReusableFormProps) {
  const [values, setValues] = useState<Record<string, string | number>>(() => {
    const init: Record<string, string | number> = {};
    for (const field of fields) {
      init[field.name] = initialValues?.[field.name] ?? "";
    }
    return init;
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    name: string,
    value: string | number
  ) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    for (const field of fields) {
      if (field.required) {
        const val = values[field.name];
        if (val === "" || val === undefined || val === null) {
          newErrors[field.name] = `กรุณากรอก${field.label}`;
        }
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(values);
  };

  const renderField = (field: FieldConfig) => {
    const value = values[field.name] ?? "";
    const error = errors[field.name];

    const baseInputStyle: React.CSSProperties = {
      width: "100%",
      padding: "8px 12px",
      border: error ? "1px solid #e00" : "1px solid #ccc",
      borderRadius: 4,
      fontSize: 14,
      boxSizing: "border-box",
    };

    let input: React.ReactNode;

    switch (field.type) {
      case "select":
        input = (
          <select
            name={field.name}
            value={String(value)}
            onChange={(e) => handleChange(field.name, e.target.value)}
            aria-label={field.label}
            style={baseInputStyle}
          >
            <option value="">{field.placeholder ?? `เลือก${field.label}`}</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
        break;

      case "textarea":
        input = (
          <textarea
            name={field.name}
            value={String(value)}
            onChange={(e) => handleChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            aria-label={field.label}
            rows={4}
            style={baseInputStyle}
          />
        );
        break;

      case "number":
        input = (
          <input
            type="number"
            name={field.name}
            value={value === "" ? "" : Number(value)}
            onChange={(e) =>
              handleChange(
                field.name,
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            placeholder={field.placeholder}
            aria-label={field.label}
            style={baseInputStyle}
          />
        );
        break;

      default:
        input = (
          <input
            type="text"
            name={field.name}
            value={String(value)}
            onChange={(e) => handleChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            aria-label={field.label}
            style={baseInputStyle}
          />
        );
    }

    return (
      <div key={field.name} style={{ marginBottom: 16 }}>
        <label
          htmlFor={field.name}
          style={{ display: "block", marginBottom: 4, fontWeight: 500, fontSize: 14 }}
        >
          {field.label}
          {field.required && <span style={{ color: "#e00", marginLeft: 2 }}>*</span>}
        </label>
        {input}
        {error && (
          <span role="alert" style={{ color: "#e00", fontSize: 12, marginTop: 4, display: "block" }}>
            {error}
          </span>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {fields.map(renderField)}
      <button
        type="submit"
        style={{
          padding: "10px 24px",
          cursor: "pointer",
          border: "none",
          borderRadius: 4,
          background: "#0070f3",
          color: "#fff",
          fontSize: 14,
          fontWeight: 600,
          marginTop: 8,
        }}
      >
        {submitLabel}
      </button>
    </form>
  );
}
