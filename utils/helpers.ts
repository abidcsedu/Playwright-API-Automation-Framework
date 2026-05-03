export function generateUniqueEmail(prefix = "test"): string {
  const timestamp = Date.now();
  const rand = Math.random().toString(36).substring(2, 8);
  return `${prefix}_${timestamp}_${rand}@example.com`;
}

export function generateBookingDates() {
  const checkinDate = new Date();
  checkinDate.setDate(checkinDate.getDate() + 1); // tomorrow

  const checkoutDate = new Date();
  checkoutDate.setDate(checkinDate.getDate() + 3); // 3 days later

  return {
    checkin: checkinDate.toISOString().split("T")[0],
    checkout: checkoutDate.toISOString().split("T")[0],
  };
}
