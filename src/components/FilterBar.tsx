
import { Search, Tag, X, ChevronDown } from "lucide-react";
import { CATEGORIES } from "../lib/constants";
import type { Category, Filters } from "../types";

interface Props {
  filters: Filters;
  totalEvents: number;
  filteredCount: number;
  onChange: (filters: Filters) => void;
  onClear: () => void;
}

export function FilterBar({
  filters,
  totalEvents,
  filteredCount,
  onChange,
  onClear,
}: Props) {
  const hasActiveFilters =
    filters.category !== "" || filters.dateFrom !== "" || filters.dateTo !== "";

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "9px 14px",
    borderRadius: 8,
    border: "1px solid #334155",
    background: "#0f172a",
    color: "#f1f5f9",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 11,
    fontWeight: 600,
    color: "#64748b",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: 12,
        border: "1px solid #334155",
        padding: "16px 20px",
        marginBottom: 24,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 200px 160px 160px",
          gap: 12,
          alignItems: "end",
        }}
      >
        <div>
          <label style={labelStyle}>Buscar</label>
          <div style={{ position: "relative" }}>
            <Search
              size={15}
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#64748b",
              }}
            />
            <input
              style={{ ...inputStyle, paddingLeft: 36 }}
              placeholder="Nombre o descripción..."
              value={filters.search}
              onChange={(e) =>
                onChange({ ...filters, search: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Categoría</label>
          <div style={{ position: "relative" }}>
            <Tag
              size={13}
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#64748b",
              }}
            />
            <select
              style={{
                ...inputStyle,
                paddingLeft: 30,
                paddingRight: 30,
                appearance: "none",
                cursor: "pointer",
              }}
              value={filters.category}
              onChange={(e) =>
                onChange({ ...filters, category: e.target.value as Category | "" })
              }
            >
              <option value="">Todas</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              style={{
                position: "absolute",
                right: 10,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#64748b",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Desde</label>
          <input
            type="date"
            style={inputStyle}
            value={filters.dateFrom}
            onChange={(e) =>
              onChange({ ...filters, dateFrom: e.target.value })
            }
          />
        </div>

        <div>
          <label style={labelStyle}>Hasta</label>
          <input
            type="date"
            style={inputStyle}
            value={filters.dateTo}
            onChange={(e) =>
              onChange({ ...filters, dateTo: e.target.value })
            }
          />
        </div>
      </div>

      {(hasActiveFilters || filters.search) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid #334155",
          }}
        >
          <span style={{ fontSize: 12, color: "#94a3b8" }}>
            Mostrando {filteredCount} de {totalEvents} eventos
          </span>
          <button
            onClick={onClear}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: "4px 12px",
              borderRadius: 6,
              background: "transparent",
              border: "1px solid #475569",
              color: "#94a3b8",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <X size={12} /> Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
