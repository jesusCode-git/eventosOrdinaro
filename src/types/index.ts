// ============================================================
// TIPOS GLOBALES DE LA APLICACIÓN
// ============================================================

/** Categorías disponibles para un evento */
export type Category =
  | "General"
  | "Trabajo"
  | "Personal"
  | "Social"
  | "Educación"
  | "Salud";

/** Estructura completa de un evento (como viene de Supabase) */
export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;       // "YYYY-MM-DD"
  time: string;       // "HH:MM"
  location: string;
  category: Category;
  color: string;      // hex, ej: "#6366f1"
  created_at?: string;
}

/** Datos del formulario para crear o editar (sin id ni created_at) */
export type EventForm = Omit<Event, "id" | "created_at">;

/** Estado de los filtros de búsqueda */
export interface Filters {
  search: string;
  category: Category | "";
  dateFrom: string;
  dateTo: string;
}

/** Notificación toast */
export interface Toast {
  id: number;
  type: "success" | "error";
  message: string;
}
