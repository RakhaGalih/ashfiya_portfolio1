import React from "react";
import { COLORS } from "../../../../styles/colors";

export type ColumnTable<T> = {
  key: keyof T | "action";
  title: string;
  align?: "left" | "center" | "right";
  render?: (value: any, row: T, index: number) => React.ReactNode;
};

type TableProps<T> = {
  columns: ColumnTable<T>[];
  data: T[];
  minWidth?: number;
};

export function Table<T extends Record<string, any>>({
  columns,
  data,
  minWidth = 700,
}: TableProps<T>) {
  const lastColIndex = columns.length - 1;

  return (
      <div
        style={{
          width: "100%",
          overflowX: "auto",
          borderRadius: 12,
          border: `1px solid ${COLORS.neutral_800}`,
        }}
      >
        <table
          style={{
            width: "100%",
            minWidth: `${minWidth}px`,
            borderCollapse: "collapse",
          }}
        >
        <thead style={{
          backgroundColor: COLORS.neutral_300,
          borderRadius: 12,
        }}>
          <tr>
            {columns.map((col, colIndex) => (
              <th
                key={String(col.key)}
                style={{
                  textAlign: col.align || "left",
                  padding: "14px",
                  borderBottom: `1px solid ${COLORS.neutral_800}`,
                  borderRight: colIndex < lastColIndex ? `1px solid ${COLORS.neutral_800}` : undefined,
                  color: COLORS.neutral_600,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  
                }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody style={{
          backgroundColor: COLORS.white,
          borderRadius: 12,
        }}>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((col, colIndex) => {
                const value =
                  col.key === "action" ? null : row[col.key];
                const isLastCol = colIndex === lastColIndex;
                const isLastRow = rowIndex === data.length - 1;

                return (
                  <td
                    key={String(col.key)}
                    style={{
                      textAlign: col.align || "left",
                      padding: "14px",
                      borderRight: !isLastCol ? `1px solid ${COLORS.neutral_800}` : undefined,
                      borderBottom: !isLastRow ? `1px solid ${COLORS.neutral_800}` : undefined,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {col.render
                      ? col.render(value, row, rowIndex)
                      : value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
  );
}