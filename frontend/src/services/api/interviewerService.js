import api from "./axios";

export const getMySlots = async () => {
  const response = await api.get("/slots");

  return response.data;
};

export const createSlot = async (slotData) => {
  const response = await api.post("/slots", slotData);

  return response.data;
};

export const deleteSlot = async (slotId) => {
  const response = await api.delete(`/slots/${slotId}`);

  return response.data;
};

export const getInterviewers = async () => {
  const response = await api.get("/profile/interviewers");

  return response.data;
};

export const getInterviewerById = async (id) => {
  const response = await api.get(`/profile/interviewers/${id}`);
  return response.data;
};

export const getAvailableSlots = async (interviewerId) => {
  const response = await api.get(`/slots/interviewer/${interviewerId}`);
  return response.data;
};

export const getBookingRequests = async (status = "Pending") => {
  const response = await api.get("/bookings/requests", {
    params: status ? { status } : undefined,
  });
  return response.data;
};

export const acceptBookingRequest = async (bookingId, payload = {}) => {
  const response = await api.patch(`/bookings/${bookingId}/accept`, payload);
  return response.data;
};

export const rejectBookingRequest = async (bookingId) => {
  const response = await api.patch(`/bookings/${bookingId}/reject`);
  return response.data;
};
