import { getSession } from "./auth";

export async function requireUser() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}

export async function requireAdmin() {
  const session = await requireUser();
  if (session.role !== "ADMIN") throw new Error("Forbidden");
  return session;
}

export async function requireHost() {
  const session = await requireUser();
  if (session.role !== "HOST" && session.role !== "ADMIN") throw new Error("Forbidden");
  return session;
}

export async function requireTraveller() {
  const session = await requireUser();
  if (session.role !== "TRAVELLER" && session.role !== "ADMIN") throw new Error("Forbidden");
  return session;
}

// Helpers for specific checks without throwing
export async function canEditStay(stayHostId: string | null) {
  const session = await getSession();
  if (!session) return false;
  if (session.role === "ADMIN") return true;
  if (session.role === "HOST" && stayHostId === session.id) return true;
  return false;
}

export async function canViewBookingRequest(bookingUserId: string | null, stayHostId: string | null) {
  const session = await getSession();
  if (!session) return false;
  if (session.role === "ADMIN") return true;
  if (session.role === "HOST" && stayHostId === session.id) return true;
  if (session.role === "TRAVELLER" && bookingUserId === session.id) return true;
  return false;
}
