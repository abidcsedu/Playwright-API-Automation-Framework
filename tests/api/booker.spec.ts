import { test, expect } from "@playwright/test";
import {
  createToken,
  getBookingIds,
  getBooking,
  createBooking,
  updateBooking,
  partialUpdateBooking,
  deleteBooking,
  BookingPayload,
} from "../../utils/apiClient";
import { loadTestData } from "../../utils/dataLoader";

const bookerData = loadTestData<BookingPayload[]>("fixtures/bookerTestData.json");

test.describe("Restful-Booker API CRUD Operations", () => {
  let authToken: string;
  let createdBookingId: number;

  test.beforeAll(async ({ request }) => {
    // Generate auth token required for PUT/PATCH/DELETE
    const response = await createToken(request);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeDefined();
    authToken = body.token;
  });

  test("GET /booking - Returns list of booking IDs", { tag: ["@smoke"] }, async ({ request }) => {
    const response = await getBookingIds(request);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    if (body.length > 0) {
      expect(body[0].bookingid).toBeDefined();
    }
  });

  test("POST /booking - Creates a new booking", { tag: ["@smoke"] }, async ({ request }) => {
    const payload = bookerData[0];
    const response = await createBooking(request, payload);
    
    expect(response.status()).toBe(200);
    const body = await response.json();
    
    expect(body.bookingid).toBeDefined();
    expect(body.booking.firstname).toBe(payload.firstname);
    expect(body.booking.lastname).toBe(payload.lastname);
    
    // Save ID for subsequent tests
    createdBookingId = body.bookingid;
  });

  test("GET /booking/:id - Returns specific booking details", { tag: ["@smoke"] }, async ({ request }) => {
    const response = await getBooking(request, createdBookingId);
    expect(response.status()).toBe(200);
    const body = await response.json();
    
    const payload = bookerData[0];
    expect(body.firstname).toBe(payload.firstname);
    expect(body.lastname).toBe(payload.lastname);
    expect(body.totalprice).toBe(payload.totalprice);
  });

  test("PUT /booking/:id - Updates an existing booking", { tag: ["@regression"] }, async ({ request }) => {
    const updatePayload = bookerData[1];
    const response = await updateBooking(request, createdBookingId, updatePayload, authToken);
    
    expect(response.status()).toBe(200);
    const body = await response.json();
    
    expect(body.firstname).toBe(updatePayload.firstname);
    expect(body.totalprice).toBe(updatePayload.totalprice);
  });

  test("PATCH /booking/:id - Partially updates a booking", { tag: ["@regression"] }, async ({ request }) => {
    const patchPayload = { firstname: "James", totalprice: 150 };
    const response = await partialUpdateBooking(request, createdBookingId, patchPayload, authToken);
    
    expect(response.status()).toBe(200);
    const body = await response.json();
    
    expect(body.firstname).toBe("James");
    expect(body.totalprice).toBe(150);
    // Unpatched fields should remain from previous PUT
    expect(body.lastname).toBe(bookerData[1].lastname);
  });

  test("DELETE /booking/:id - Deletes a booking", { tag: ["@smoke"] }, async ({ request }) => {
    const response = await deleteBooking(request, createdBookingId, authToken);
    expect(response.status()).toBe(201); // Booker returns 201 Created for DELETE success
    
    // Verify it's gone
    const getResponse = await getBooking(request, createdBookingId);
    expect(getResponse.status()).toBe(404);
  });

  test("DELETE /booking/:id without token - Returns 403 Forbidden", { tag: ["@negative"] }, async ({ request }) => {
    // Create temp booking
    const createResp = await createBooking(request, bookerData[0]);
    const tempId = (await createResp.json()).bookingid;

    // Attempt delete with invalid token
    const deleteResp = await deleteBooking(request, tempId, "invalid_token");
    expect(deleteResp.status()).toBe(403);

    // Cleanup
    await deleteBooking(request, tempId, authToken);
  });
});
