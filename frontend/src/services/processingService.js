import api from "./api";

const processingService = {
  startBatch: async (batchData) => {
    const response = await api.post("/processing/batch", batchData);
    return response.data;
  },

  completeBatch: async (id) => {
    const response = await api.put(`/processing/batch/${id}/complete`);
    return response.data;
  },

  getAllBatches: async () => {
    const response = await api.get("/processing/batches");
    return response.data;
  },

  getAvailableItems: async () => {
    const response = await api.get("/processing/available-items");
    return response.data;
  },

  getAllItemsForProcessing: async () => {
    const response = await api.get("/processing/all-items");
    return response.data;
  }
};

export default processingService;