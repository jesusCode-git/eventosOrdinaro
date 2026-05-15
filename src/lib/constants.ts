

import type { Category, EventForm } from "../types";

export const CATEGORIES: Category[] = [
  "General",
  "Trabajo",
  "Personal",
  "Social",
  "Educación",
  "Salud",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  General:    "#6366f1",
  Trabajo:    "#0ea5e9",
  Personal:   "#f59e0b",
  Social:     "#ec4899",
  Educación:  "#10b981",
  Salud:      "#ef4444",
};

export const CATEGORY_EMOJI: Record<Category, string> = {
  General:    "📌",
  Trabajo:    "💼",
  Personal:   "⭐",
  Social:     "🎉",
  Educación:  "📚",
  Salud:      "🏥",
};

export const EMPTY_FORM: EventForm = {
  name:        "",
  description: "",
  date:        "",
  time:        "",
  location:    "",
  category:    "General",
  color:       CATEGORY_COLORS["General"],
};
