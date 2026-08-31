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
