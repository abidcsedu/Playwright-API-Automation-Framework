import { APIRequestContext } from "@playwright/test";
import { BOOKER_BASE_URL, ENDPOINTS } from "./constants";

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

const baseHeaders = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

const authHeaders = (token: string) => ({
  ...baseHeaders,
  Cookie: `token=${token}`,
});

export async function createToken(request: APIRequestContext) {
  return await request.post(`${BOOKER_BASE_URL}${ENDPOINTS.auth}`, {
    data: {
      username: "admin",
      password: "password123",
    },
    headers: baseHeaders,
  });
}

export async function getBookingIds(
  request: APIRequestContext,
  params?: { firstname?: string; lastname?: string }
) {
  return await request.get(`${BOOKER_BASE_URL}${ENDPOINTS.booking}`, {
    params,
    headers: baseHeaders,
  });
}

export async function getBooking(
  request: APIRequestContext,
  id: number | string
) {
  return await request.get(`${BOOKER_BASE_URL}${ENDPOINTS.bookingById(id)}`, {
    headers: baseHeaders,
  });
}

export async function createBooking(
  request: APIRequestContext,
  payload: BookingPayload
) {
  return await request.post(`${BOOKER_BASE_URL}${ENDPOINTS.booking}`, {
    data: payload,
    headers: baseHeaders,
  });
}

export async function updateBooking(
  request: APIRequestContext,
  id: number | string,
  payload: BookingPayload,
  token: string
) {
  return await request.put(`${BOOKER_BASE_URL}${ENDPOINTS.bookingById(id)}`, {
    data: payload,
    headers: authHeaders(token),
  });
}

export async function partialUpdateBooking(
  request: APIRequestContext,
  id: number | string,
  payload: Partial<BookingPayload>,
  token: string
) {
  return await request.patch(`${BOOKER_BASE_URL}${ENDPOINTS.bookingById(id)}`, {
    data: payload,
    headers: authHeaders(token),
  });
}

export async function deleteBooking(
  request: APIRequestContext,
  id: number | string,
  token: string
) {
  return await request.delete(`${BOOKER_BASE_URL}${ENDPOINTS.bookingById(id)}`, {
    headers: authHeaders(token),
  });
}
