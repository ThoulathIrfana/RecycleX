import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import facilityService from "../../services/facilityService";

// Fetch all recycling facilities
export const fetchFacilities = createAsyncThunk(
  "facilities/fetchFacilities",
  async (_, { rejectWithValue }) => {
    try {
      return await facilityService.getAllFacilities();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        "Failed to fetch facilities"
      );
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null
};

const facilitySlice = createSlice({
  name: "facilities",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Request started
      .addCase(fetchFacilities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Request successful
      .addCase(fetchFacilities.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
      })

      // Request failed
      .addCase(fetchFacilities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default facilitySlice.reducer;