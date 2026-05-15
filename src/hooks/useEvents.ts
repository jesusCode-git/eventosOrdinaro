
import { useState, useEffect, useCallback } from "react";
import { eventService } from "../services/eventService";
import type { Event, EventForm, Toast } from "../types";

export function useEvents() {
  const [events, setEvents]   = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts]   = useState<Toast[]>([]);

  const showToast = useCallback((type: Toast["type"], message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const sortByDate = (list: Event[]) =>
    [...list].sort((a, b) => a.date.localeCompare(b.date));

  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      const data = await eventService.getAll();
      setEvents(data);
    } catch (err) {
      console.error(err);
      showToast("error", "Error al cargar los eventos");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const createEvent = async (form: EventForm) => {
    try {
      const created = await eventService.create(form);
      setEvents((prev) => sortByDate([...prev, created]));
      showToast("success", "Evento creado exitosamente ✓");
    } catch (err) {
      console.error(err);
      showToast("error", "No se pudo crear el evento");
    }
  };

  const updateEvent = async (id: string, form: Partial<EventForm>) => {
    try {
      const updated = await eventService.update(id, form);
      setEvents((prev) => sortByDate(prev.map((e) => (e.id === id ? updated : e))));
      showToast("success", "Evento actualizado ✓");
    } catch (err) {
      console.error(err);
      showToast("error", "No se pudo actualizar el evento");
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      await eventService.delete(id);
      setEvents((prev) => prev.filter((e) => e.id !== id));
      showToast("success", "Evento eliminado");
    } catch (err) {
      console.error(err);
      showToast("error", "No se pudo eliminar el evento");
    }
  };

  return {
    events,
    loading,
    toasts,
    createEvent,
    updateEvent,
    deleteEvent,
  };
}
