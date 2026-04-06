"use client";

import React, { useState, useMemo } from "react";

export interface Column<T> {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  searchable?: boolean;
  searchKeys?: (keyof T)[];
  pageSize?: number;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
}

export default function DataTable<T>({
  columns,
  data,
  searchable = false,
  searchKeys = [],
  pageSize = 10,
  onEdit,
  onDelete,
}: DataTableProps<T>) {
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    if (!searchable || !searchText.trim()) return data;
    const lower = searchText.toLowerCase();
    return data.filter((row) =>
      searchKeys.some((key) =>
        String(row[key]).toLowerCase().includes(lower)
      )
    );
  }, [data, searchText, searchable, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageData = filteredData.slice(startIndex, startIndex + pageSize);

  const showActions = Boolean(onEdit || onDelete);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div style={{ width: "100%" }}>
      {searchable && (
        <div style={{ marginBottom: 16 }}>
          <input
            type="text"
            placeholder="ค้นหา..."
            value={searchText}
            onChange={handleSearchChange}
            aria-label="ค้นหา"
            style={{
              padding: "8px 12px",
              width: "100%",
              maxWidth: 400,
              border: "1px solid #ccc",
              borderRadius: 4,
              fontSize: 14,
            }}
          />
        </div>
      )}

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 14,
        }}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                style={{
                  textAlign: "left",
                  padding: "10px 8px",
                  borderBottom: "2px solid #ddd",
                  fontWeight: 600,
                }}
              >
                {col.header}
              </th>
            ))}
            {showActions && (
              <th
                style={{
                  textAlign: "left",
                  padding: "10px 8px",
                  borderBottom: "2px solid #ddd",
                  fontWeight: 600,
                }}
              >
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {pageData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (showActions ? 1 : 0)}
                style={{ padding: "20px 8px", textAlign: "center", color: "#888" }}
              >
                ไม่พบข้อมูล
              </td>
            </tr>
          ) : (
            pageData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    style={{
                      padding: "8px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {col.render
                      ? col.render(row[col.key], row)
                      : String(row[col.key] ?? "")}
                  </td>
                ))}
                {showActions && (
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                    {onEdit && (
                      <button
                        onClick={() => onEdit(row)}
                        style={{
                          marginRight: 8,
                          padding: "4px 12px",
                          cursor: "pointer",
                          border: "1px solid #0070f3",
                          borderRadius: 4,
                          background: "transparent",
                          color: "#0070f3",
                          fontSize: 13,
                        }}
                      >
                        แก้ไข
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row)}
                        style={{
                          padding: "4px 12px",
                          cursor: "pointer",
                          border: "1px solid #e00",
                          borderRadius: 4,
                          background: "transparent",
                          color: "#e00",
                          fontSize: 13,
                        }}
                      >
                        ลบ
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginTop: 16,
          }}
        >
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            style={{
              padding: "6px 14px",
              cursor: safePage <= 1 ? "not-allowed" : "pointer",
              border: "1px solid #ccc",
              borderRadius: 4,
              background: safePage <= 1 ? "#f5f5f5" : "#fff",
              fontSize: 13,
            }}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              aria-current={page === safePage ? "page" : undefined}
              style={{
                padding: "6px 12px",
                cursor: "pointer",
                border: page === safePage ? "1px solid #0070f3" : "1px solid #ccc",
                borderRadius: 4,
                background: page === safePage ? "#0070f3" : "#fff",
                color: page === safePage ? "#fff" : "inherit",
                fontWeight: page === safePage ? 600 : 400,
                fontSize: 13,
              }}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            style={{
              padding: "6px 14px",
              cursor: safePage >= totalPages ? "not-allowed" : "pointer",
              border: "1px solid #ccc",
              borderRadius: 4,
              background: safePage >= totalPages ? "#f5f5f5" : "#fff",
              fontSize: 13,
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
