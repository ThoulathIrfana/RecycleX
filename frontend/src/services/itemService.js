import api from "./api";

const itemService = {
  updateWeight: async (id, weight, grade) => {
    const response = await api.put(
      `/items/${id}/weight?weight=${weight}&grade=${grade}`
    );

    return response.data;
  }
};

export default itemService;