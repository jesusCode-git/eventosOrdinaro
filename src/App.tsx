
import { useState } from "react";
import { Plus, Calendar, Loader2 } from "lucide-react";

import { useEvents }    from "./hooks/useEvents";
import { FilterBar }    from "./components/FilterBar";
import { EventCard }    from "./components/EventCard";
import { EventModal }   from "./components/EventModal";
import { ToastList }    from "./components/ToastList";

import type { Event, EventForm, Filters } from "./types";

const EMPTY_FILTERS: Filters = {
  search:   "",
  category: "",
  dateFrom: "",
  dateTo:   "",
};

export default function App() {
  const { events, loading, toasts, createEvent, updateEvent, deleteEvent } =
    useEvents();

  const [filters, setFilters]         = useState<Filters>(EMPTY_FILTERS);
  const [showModal, setShowModal]     = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const filteredEvents = events.filter((e) => {
    const matchSearch =
      e.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      e.description?.toLowerCase().includes(filters.search.toLowerCase());

    const matchCategory =
      filters.category === "" || e.category === filters.category;

    const matchFrom =
      filters.dateFrom === "" || e.date >= filters.dateFrom;

    const matchTo =
      filters.dateTo === "" || e.date <= filters.dateTo;

    return matchSearch && matchCategory && matchFrom && matchTo;
  });

  function openCreateModal() {
    setEditingEvent(null);
    setShowModal(true);
  }

  function openEditModal(event: Event) {
    setEditingEvent(event);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingEvent(null);
  }

  function handleSubmit(form: EventForm) {
    if (editingEvent) {
      updateEvent(editingEvent.id, form);
    } else {
      createEvent(form);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 16px" }}>

        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "center",
            marginBottom:   32,
          }}
        >
          <div>
            <h1
              style={{
                margin:     0,
                fontSize:   28,
                fontWeight: 700,
                background: "linear-gradient(135deg, #6366f1, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor:  "transparent",
              }}
            >
              Gestión de Eventos
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: 14, color: "#64748b" }}>
              {events.length} evento{events.length !== 1 ? "s" : ""} registrado
              {events.length !== 1 ? "s" : ""}
            </p>
          </div>

          <button
            onClick={openCreateModal}
            style={{
              display:     "flex",
              alignItems:  "center",
              gap:         8,
              padding:     "10px 20px",
              borderRadius: 10,
              background:  "linear-gradient(135deg, #6366f1, #8b5cf6)",
              border:      "none",
              color:       "#fff",
              cursor:      "pointer",
              fontSize:    14,
              fontWeight:  700,
              letterSpacing: "0.03em",
              boxShadow:   "0 4px 16px rgba(99,102,241,0.35)",
            }}
          >
            <Plus size={18} /> Nuevo Evento
          </button>
        </div>

        <FilterBar
          filters={filters}
          totalEvents={events.length}
          filteredCount={filteredEvents.length}
          onChange={setFilters}
          onClear={() => setFilters(EMPTY_FILTERS)}
        />

        {loading && (
          <div
            style={{
              display:        "flex",
              justifyContent: "center",
              alignItems:     "center",
              gap:            10,
              padding:        "60px 0",
              color:          "#64748b",
            }}
          >
            <Loader2
              size={20}
              style={{ animation: "spin 1s linear infinite" }}
            />
            <span>Cargando eventos desde Supabase...</span>
          </div>
        )}

        {!loading && filteredEvents.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding:   "60px 0",
              color:     "#475569",
            }}
          >
            <Calendar
              size={40}
              style={{ margin: "0 auto 12px", display: "block", opacity: 0.35 }}
            />
            <p
              style={{ margin: 0, fontSize: 16, fontWeight: 600, color: "#64748b" }}
            >
              {events.length === 0
                ? "No hay eventos todavía"
                : "Ningún evento coincide con los filtros"}
            </p>
            <p style={{ margin: "6px 0 0", fontSize: 13 }}>
              {events.length === 0
                ? 'Crea tu primer evento con el botón "Nuevo Evento"'
                : "Ajusta los filtros o limpia la búsqueda"}
            </p>
          </div>
        )}

        {!loading && filteredEvents.length > 0 && (
          <div
            style={{
              display:             "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap:                 16,
            }}
          >
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onEdit={openEditModal}
                onDelete={deleteEvent}
              />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <EventModal
          event={editingEvent}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}

      <ToastList toasts={toasts} />
    </div>
  );
}
