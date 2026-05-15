

import { supabase } from "../lib/supabase";
import type { Event, EventForm } from "../types";

export const eventService = {


  async getAll(): Promise<Event[]> {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("date", { ascending: true });

    if (error) throw new Error(error.message);
    return data as Event[];
  },

  async create(form: EventForm): Promise<Event> {
    const { data, error } = await supabase
      .from("events")
      .insert([form])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Event;
  },

  async update(id: string, form: Partial<EventForm>): Promise<Event> {
    const { data, error } = await supabase
      .from("events")
      .update(form)
      .eq("id", id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Event;
  },

 
  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from("events")
      .delete()
      .eq("id", id);

    if (error) throw new Error(error.message);
  },
};
