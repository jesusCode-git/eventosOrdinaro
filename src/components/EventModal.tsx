
import { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import { CATEGORIES, CATEGORY_COLORS, EMPTY_FORM } from "../lib/constants";
import type { Event, EventForm, Category } from "../types";

interface Props {
  event: Event | null;
  onClose: () => void;
  onSubmit: (form: EventForm) => void;
}

export function EventModal({ event, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<EventForm>(
    event
      ? {
          name:        event.name,
          description: event.description,
          date:        event.date,
          time:        event.time,
          location:    event.location,
          category:    event.category,
          color:       event.color,
        }
      : EMPTY_FORM
  );

  const isEditing = !!event;
  const isValid   = form.name.trim() !== "" && form.date !== "";

  function handleChange(field: keyof EventForm, value: string) {
    if (field === "category") {
      setForm((prev) => ({
        ...prev,
        category: value as Category,
        color:    CATEGORY_COLORS[value as Category],
      }));
    } else {
      setForm((prev) => ({ ...prev, [field]: value }));
    }
  }

  function handleSubmit() {
    if (!isValid) return;
    onSubmit(form);
    onClose();
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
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
    fontSize: 12,
    fontWeight: 600,
    color: "#94a3b8",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  return (
    <div
      onClick={onClose}
      style={{
        position:       "fixed",
        inset:          0,
        background:     "rgba(0,0,0,0.7)",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        zIndex:         500,
        padding:        16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background:   "#1e293b",
          borderRadius: 16,
          border:       "1px solid #334155",
          padding:      28,
          width:        "100%",
          maxWidth:     520,
          maxHeight:    "90vh",
          overflowY:    "auto",
          boxShadow:    "0 24px 64px rgba(0,0,0,0.6)",
          animation:    "fadeIn 0.15s ease",
        }}
      >
        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "center",
            marginBottom:   24,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>
            {isEditing ? "✏️ Editar Evento" : "✨ Nuevo Evento"}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border:     "none",
              cursor:     "pointer",
              color:      "#64748b",
              padding:    4,
              lineHeight: 0,
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          <div>
            <label style={labelStyle}>Nombre del Evento *</label>
            <input
              style={inputStyle}
              placeholder="Ej. Reunión de equipo"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>

          <div>
            <label style={labelStyle}>Descripción</label>
            <textarea
              style={{ ...inputStyle, resize: "vertical", minHeight: 80 }}
              placeholder="Detalles del evento..."
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={labelStyle}>Fecha *</label>
              <input
                type="date"
                style={inputStyle}
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Hora</label>
              <input
                type="time"
                style={inputStyle}
                value={form.time}
                onChange={(e) => handleChange("time", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Ubicación</label>
            <input
              style={inputStyle}
              placeholder="Ej. Sala de juntas, Zoom, Dirección..."
              value={form.location}
              onChange={(e) => handleChange("location", e.target.value)}
            />
          </div>

          <div>
            <label style={labelStyle}>Categoría</label>
            <div style={{ position: "relative" }}>
              <select
                style={{
                  ...inputStyle,
                  appearance: "none",
                  paddingRight: 36,
                  cursor: "pointer",
                }}
                value={form.category}
                onChange={(e) => handleChange("category", e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                style={{
                  position:       "absolute",
                  right:          12,
                  top:            "50%",
                  transform:      "translateY(-50%)",
                  color:          "#64748b",
                  pointerEvents:  "none",
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button
              onClick={onClose}
              style={{
                flex:       1,
                padding:    "11px 0",
                borderRadius: 8,
                background: "transparent",
                border:     "1px solid #334155",
                color:      "#94a3b8",
                cursor:     "pointer",
                fontSize:   14,
                fontWeight: 600,
              }}
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              disabled={!isValid}
              style={{
                flex:       2,
                padding:    "11px 0",
                borderRadius: 8,
                background: isValid
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "#334155",
                border:     "none",
                color:      "#fff",
                cursor:     isValid ? "pointer" : "not-allowed",
                fontSize:   14,
                fontWeight: 700,
                letterSpacing: "0.03em",
                opacity:    isValid ? 1 : 0.6,
              }}
            >
              {isEditing ? "Guardar Cambios" : "Crear Evento"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
