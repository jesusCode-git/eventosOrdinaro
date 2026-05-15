
import { CheckCircle, AlertCircle } from "lucide-react";
import type { Toast } from "../types";

interface Props {
  toasts: Toast[];
}

export function ToastList({ toasts }: Props) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 1000,
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 18px",
            borderRadius: 10,
            background: t.type === "success" ? "#064e3b" : "#450a0a",
            border: `1px solid ${t.type === "success" ? "#10b981" : "#ef4444"}`,
            color: "#f1f5f9",
            fontSize: 14,
            fontWeight: 500,
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            animation: "slideIn 0.2s ease",
          }}
        >
          {t.type === "success" ? (
            <CheckCircle size={16} color="#10b981" />
          ) : (
            <AlertCircle size={16} color="#ef4444" />
          )}
          {t.message}
        </div>
      ))}
    </div>
  );
}
