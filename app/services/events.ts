import api from "./api";

export interface EventResponse {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string; // Maps to eventDate in backend
  startTime: string;
  endTime: string;
  category: string;
  status: string;
  maxVolunteers: number;
  currentVolunteers: number;
  // Adding fields from VMS-API Docs to match UI progress bars
  requiredVolunteers: number; 
  registeredVolunteers: number;
  organizerId: string;
  organizerName: string;
  createdAt: string;
  updatedAt: string;
}

export async function getEvents(upcoming?: boolean, signal?: AbortSignal): Promise<EventResponse[]> {
  const params = upcoming !== undefined ? { upcoming } : {};
  const { data } = await api.get<EventResponse[]>("/api/events", { params, signal });
  return data;
}

/**
 * Registers the current user for an event
 * POST /api/participations/events/{eventId}/register
 */
export async function registerForEvent(eventId: string) {
  const { data } = await api.post(`/api/participations/events/${eventId}/register`);
  return data;
}

/**
 * Cancels user participation
 * POST /api/participations/events/{eventId}/cancel
 */
export async function cancelParticipation(eventId: string) {
  const { data } = await api.post(`/api/participations/events/${eventId}/cancel`);
  return data;
}