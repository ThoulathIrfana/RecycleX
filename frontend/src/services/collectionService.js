import api from "./api";

const collectionService = {
  getMyCollections: async (userId) => {
    const response = await api.get(`/collections/my?userId=${userId}`);
    return response.data;
  },

  getAgentTasks: async (agentId) => {
    const response = await api.get(
      `/collections/agent?agentId=${agentId}`
    );
    return response.data;
  },

  getAllCollections: async () => {
    const response = await api.get("/collections");
    return response.data;
  },

  markAsCollected: async (id, agentId, facilityId) => {
    const response = await api.put(
      `/collections/${id}/collect?agentId=${agentId}&facilityId=${facilityId}`
    );
    return response.data;
  },

  requestInspection: async (agentId) => {
    const response = await api.post(
      `/collections/agent/${agentId}/request-inspection`
    );
    return response.data;
  },

  approveInspection: async (id) => {
    const response = await api.put(
      `/collections/${id}/approve`
    );
    return response.data;
  },

  deleteCollection: async (id) => {
    const response = await api.delete(
      `/collections/${id}`
    );
    return response.data;
  },
};

export default collectionService;