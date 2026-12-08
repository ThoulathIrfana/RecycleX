import api from "./api";

const facilityService = {
  getAllFacilities: async () => {
    const response = await api.get("/facilities");
    return response.data;
  },

  getFacilityStats: async (id) => {
    const response = await api.get(`/facilities/${id}`);
    return response.data;
  },

  createFacility: async (facilityData) => {
    const response = await api.post("/facilities", facilityData);
    return response.data;
  }
};

export default facilityService;