
import { useState } from "react";
import { Calendar, Clock, MapPin, Pencil, Trash2 } from "lucide-react";
import type { Event } from "../types";

interface Props {
  event: Event;
  onEdit:   (event: Event) => void;
  onDelete: (id: string) => void;
}

export function EventCard({ event, onEdit, onDelete }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formattedDate = new Date(event.date + "T12:00:00").toLocaleDateString("es-MX", {
    weekday: "short",
    day:     "numeric",
    month:   "short",
    year:    "numeric",
  });

  const isPast = new Date(event.date + "T23:59:59") < new Date();

  return (
    <div
      style={{
        background:    "#1e293b",
        borderRadius:  12,
        border:        "1px solid #334155",
        overflow:      "hidden",
        transition:    "transform 0.15s, box-shadow 0.15s",
        opacity:       isPast ? 0.6 : 1,
        animation:     "fadeIn 0.2s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform  = "translateY(-2px)";
        el.style.boxShadow  = "0 8px 24px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform  = "";
        el.style.boxShadow  = "";
      }}
    >
      <div style={{ height: 4, background: event.color }} />

      <div style={{ padding: "16px 18px" }}>

        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "flex-start",
            marginBottom:   10,
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              style={{
                margin:     0,
                fontSize:   15,
                fontWeight: 700,
                color:      "#f1f5f9",
                lineHeight: 1.3,
                overflow:       "hidden",
                textOverflow:   "ellipsis",
                whiteSpace:     "nowrap",
              }}
            >
              {event.name}
            </h3>
            <span
              style={{
                display:    "inline-block",
                marginTop:  4,
                padding:    "2px 8px",
                borderRadius: 99,
                background: event.color + "22",
                border:     `1px solid ${event.color}55`,
                color:      event.color,
                fontSize:   11,
                fontWeight: 600,
              }}
            >
              {event.category}
            </span>
          </div>

          {isPast && (
            <span
              style={{
                flexShrink:   0,
                marginLeft:   8,
                fontSize:     10,
                fontWeight:   600,
                color:        "#64748b",
                background:   "#0f172a",
                padding:      "2px 8px",
                borderRadius: 99,
                border:       "1px solid #334155",
              }}
            >
              PASADO
            </span>
          )}
        </div>

        {event.description && (
          <p
            style={{
              margin:              "0 0 12px",
              fontSize:            13,
              color:               "#94a3b8",
              lineHeight:          1.5,
              display:             "-webkit-box",
              WebkitLineClamp:     2,
              WebkitBoxOrient:     "vertical",
              overflow:            "hidden",
            }}
          >
            {event.description}
          </p>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <div
            style={{
              display:    "flex",
              alignItems: "center",
              gap:        6,
              fontSize:   12,
              color:      "#64748b",
            }}
          >
            <Calendar size={12} />
            <span>{formattedDate}</span>
            {event.time && (
              <>
                <Clock size={12} style={{ marginLeft: 4 }} />
                <span>{event.time}</span>
              </>
            )}
          </div>

          {event.location && (
            <div
              style={{
                display:    "flex",
                alignItems: "center",
                gap:        6,
                fontSize:   12,
                color:      "#64748b",
              }}
            >
              <MapPin size={12} />
              <span
                style={{
                  overflow:     "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace:   "nowrap",
                }}
              >
                {event.location}
              </span>
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>

          <button
            onClick={() => onEdit(event)}
            style={{
              flex:           1,
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              gap:            6,
              padding:        "7px 0",
              borderRadius:   7,
              background:     "transparent",
              border:         "1px solid #334155",
              color:          "#94a3b8",
              cursor:         "pointer",
              fontSize:       12,
              fontWeight:     600,
            }}
          >
            <Pencil size={12} /> Editar
          </button>

          {confirmDelete ? (
            <div style={{ flex: 1, display: "flex", gap: 4 }}>
              <button
                onClick={() => onDelete(event.id)}
                style={{
                  flex:         1,
                  padding:      "7px 0",
                  borderRadius: 7,
                  background:   "#ef4444",
                  border:       "none",
                  color:        "#fff",
                  cursor:       "pointer",
                  fontSize:     12,
                  fontWeight:   700,
                }}
              >
                Sí, eliminar
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                style={{
                  flex:         1,
                  padding:      "7px 0",
                  borderRadius: 7,
                  background:   "transparent",
                  border:       "1px solid #334155",
                  color:        "#94a3b8",
                  cursor:       "pointer",
                  fontSize:     12,
                  fontWeight:   600,
                }}
              >
                No
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              style={{
                flex:           1,
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                gap:            6,
                padding:        "7px 0",
                borderRadius:   7,
                background:     "transparent",
                border:         "1px solid #334155",
                color:          "#ef4444",
                cursor:         "pointer",
                fontSize:       12,
                fontWeight:     600,
              }}
            >
              <Trash2 size={12} /> Eliminar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
