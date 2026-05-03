export const BASE_URL = process.env.BASE_URL || "https://demoblaze.com";

export const BOOKER_BASE_URL =
  process.env.BOOKER_BASE_URL || "https://restful-booker.herokuapp.com";

export const ENDPOINTS = {
  auth: "/auth",
  booking: "/booking",
  bookingById: (id: number | string) => `/booking/${id}`,
} as const;
