import api from "./axios";

export const createBooking = async (bookingData) => {
  const response = await api.post("/bookings", bookingData);
  return response.data;
};

export const getMyBookings = async (status) => {
  const response = await api.get("/bookings/my", {
    params: status ? { status } : undefined,
  });
  return response.data;
};
