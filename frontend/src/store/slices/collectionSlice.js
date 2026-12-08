import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import collectionService from "../../services/collectionService";

// ==========================================
// GET CONTRIBUTOR COLLECTIONS
// ==========================================
export const fetchCollections = createAsyncThunk(
  "collections/fetchCollections",
  async (userId, { rejectWithValue }) => {
    try {
      const response =
        await collectionService.getMyCollections(userId);

      console.log(
        "========== CONTRIBUTOR COLLECTIONS =========="
      );

      console.log(
        "User ID:",
        userId
      );

      console.log(
        "Response:",
        response
      );

      console.log(
        "============================================="
      );

      return response;

    } catch (error) {

      console.error(
        "Fetch collections error:",
        error
      );

      console.error(
        "HTTP STATUS:",
        error?.response?.status
      );

      console.error(
        "BACKEND RESPONSE:",
        error?.response?.data
      );

      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to fetch collections"
      );
    }
  }
);

// ==========================================
// GET AGENT COLLECTIONS
// ==========================================
export const fetchAgentCollections = createAsyncThunk(
  "collections/fetchAgentCollections",

  async (agentId, { rejectWithValue }) => {

    try {

      console.log(
        "============================================"
      );

      console.log(
        "FETCH AGENT COLLECTIONS"
      );

      console.log(
        "Agent ID:",
        agentId
      );

      console.log(
        "============================================"
      );

      const response =
        await collectionService.getAgentTasks(
          agentId
        );

      // --------------------------------------
      // COMPLETE RESPONSE
      // --------------------------------------

      console.log(
        "Agent collections API response:",
        response
      );

      // --------------------------------------
      // REQUEST IDs
      // --------------------------------------

      console.log(
        "Agent collections IDs:",
        response?.map(
          (item) => item.id
        )
      );

      // --------------------------------------
      // REQUEST STATUS + AGENT
      // --------------------------------------

      console.log(
        "Agent collections details:",
        response?.map(
          (item) => ({
            id: item.id,

            status: item.status,

            agentId:
              item.agent?.id,

            agentUsername:
              item.agent?.username,

            address:
              item.pickupAddress,

            scheduledDate:
              item.scheduledDate,

            estimatedWeight:
              item.totalWeightEstimate,
          })
        )
      );

      // --------------------------------------
      // CHECK REQUEST 12 SPECIFICALLY
      // --------------------------------------

      const request12 =
        response?.find(
          (item) => item.id === 12
        );

      console.log(
        "REQUEST 12:",
        request12 || "Request 12 NOT FOUND"
      );

      // --------------------------------------
      // CHECK ASSIGNED REQUESTS
      // --------------------------------------

      const assignedRequests =
        response?.filter(
          (item) =>
            item.status === "ASSIGNED"
        );

      console.log(
        "ASSIGNED REQUESTS:",
        assignedRequests
      );

      console.log(
        "ASSIGNED REQUEST IDs:",
        assignedRequests?.map(
          (item) => item.id
        )
      );

      console.log(
        "============================================"
      );

      return response;

    } catch (error) {

      console.error(
        "============================================"
      );

      console.error(
        "FETCH AGENT COLLECTIONS FAILED"
      );

      console.error(
        "Agent ID:",
        agentId
      );

      console.error(
        "HTTP STATUS:",
        error?.response?.status
      );

      console.error(
        "BACKEND RESPONSE:",
        error?.response?.data
      );

      console.error(
        "ERROR MESSAGE:",
        error?.message
      );

      console.error(
        "FULL ERROR:",
        error
      );

      console.error(
        "============================================"
      );

      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to fetch agent tasks"
      );
    }
  }
);

// ==========================================
// GET ALL COLLECTIONS
// ==========================================
export const fetchAllCollections = createAsyncThunk(
  "collections/fetchAllCollections",

  async (_, { rejectWithValue }) => {

    try {

      const response =
        await collectionService.getAllCollections();

      console.log(
        "========== ALL COLLECTIONS =========="
      );

      console.log(
        "Response:",
        response
      );

      console.log(
        "====================================="
      );

      return response;

    } catch (error) {

      console.error(
        "Fetch all collections error:",
        error
      );

      console.error(
        "HTTP STATUS:",
        error?.response?.status
      );

      console.error(
        "BACKEND RESPONSE:",
        error?.response?.data
      );

      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to fetch collections"
      );
    }
  }
);

// ==========================================
// COLLECT WASTE
// ==========================================
export const collectWaste = createAsyncThunk(
  "collections/collectWaste",

  async (
    {
      id,
      agentId,
      facilityId
    },
    { rejectWithValue }
  ) => {

    try {

      console.log(
        "========== REDUX COLLECT WASTE =========="
      );

      console.log({
        requestId: id,
        agentId: agentId,
        facilityId: facilityId,
      });

      const response =
        await collectionService.markAsCollected(
          id,
          agentId,
          facilityId
        );

      console.log(
        "Collect waste response:",
        response
      );

      console.log(
        "========================================="
      );

      return response;

    } catch (error) {

      console.error(
        "Collect waste error:",
        error
      );

      console.error(
        "HTTP STATUS:",
        error?.response?.status
      );

      console.error(
        "BACKEND RESPONSE:",
        error?.response?.data
      );

      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to collect waste"
      );
    }
  }
);

// ==========================================
// REQUEST MANAGER INSPECTION
// ==========================================
export const requestInspection =
  createAsyncThunk(
    "collections/requestInspection",

    async (
      agentId,
      { rejectWithValue }
    ) => {

      try {

        console.log(
          "========================================"
        );

        console.log(
          "REQUESTING MANAGER INSPECTION"
        );

        console.log(
          "Agent ID:",
          agentId
        );

        const response =
          await collectionService.requestInspection(
            agentId
          );

        console.log(
          "Inspection response:",
          response
        );

        console.log(
          "========================================"
        );

        return response;

      } catch (error) {

        console.error(
          "REQUEST INSPECTION ERROR:",
          error
        );

        console.error(
          "STATUS:",
          error?.response?.status
        );

        console.error(
          "DATA:",
          error?.response?.data
        );

        return rejectWithValue(
          error.response?.data?.message ||
            error.response?.data?.error ||
            `Request failed (${
              error.response?.status ||
              "unknown"
            })`
        );
      }
    }
  );

// ==========================================
// APPROVE INSPECTION
// ==========================================
export const approveInspection =
  createAsyncThunk(
    "collections/approveInspection",

    async (
      id,
      { rejectWithValue }
    ) => {

      try {

        const response =
          await collectionService.approveInspection(
            id
          );

        console.log(
          "Inspection approved:",
          response
        );

        return response;

      } catch (error) {

        console.error(
          "Approve inspection error:",
          error
        );

        console.error(
          "HTTP STATUS:",
          error?.response?.status
        );

        console.error(
          "BACKEND RESPONSE:",
          error?.response?.data
        );

        return rejectWithValue(
          error.response?.data?.message ||
            error.response?.data?.error ||
            "Failed to approve inspection"
        );
      }
    }
  );

// ==========================================
// INITIAL STATE
// ==========================================
const initialState = {
  items: [],
  loading: false,
  error: null,
};

// ==========================================
// SLICE
// ==========================================
const collectionSlice = createSlice({

  name: "collections",

  initialState,

  reducers: {},

  extraReducers: (builder) => {

    builder

      // ========================================
      // FETCH CONTRIBUTOR COLLECTIONS
      // ========================================

      .addCase(
        fetchCollections.pending,
        (state) => {

          state.loading = true;
          state.error = null;

        }
      )

      .addCase(
        fetchCollections.fulfilled,
        (state, action) => {

          state.loading = false;

          state.items =
            Array.isArray(action.payload)
              ? action.payload
              : [];

        }
      )

      .addCase(
        fetchCollections.rejected,
        (state, action) => {

          state.loading = false;

          state.error =
            action.payload;

        }
      )

      // ========================================
      // FETCH AGENT COLLECTIONS
      // ========================================

      .addCase(
        fetchAgentCollections.pending,
        (state) => {

          state.loading = true;
          state.error = null;

        }
      )

      .addCase(
        fetchAgentCollections.fulfilled,
        (state, action) => {

          state.loading = false;

          console.log(
            "REDUX: Agent collections stored:",
            action.payload
          );

          state.items =
            Array.isArray(action.payload)
              ? action.payload
              : [];

        }
      )

      .addCase(
        fetchAgentCollections.rejected,
        (state, action) => {

          state.loading = false;

          state.error =
            action.payload;

        }
      )

      // ========================================
      // FETCH ALL COLLECTIONS
      // ========================================

      .addCase(
        fetchAllCollections.pending,
        (state) => {

          state.loading = true;
          state.error = null;

        }
      )

      .addCase(
        fetchAllCollections.fulfilled,
        (state, action) => {

          state.loading = false;

          state.items =
            Array.isArray(action.payload)
              ? action.payload
              : [];

        }
      )

      .addCase(
        fetchAllCollections.rejected,
        (state, action) => {

          state.loading = false;

          state.error =
            action.payload;

        }
      )

      // ========================================
      // COLLECT WASTE
      // ========================================

      .addCase(
        collectWaste.pending,
        (state) => {

          state.loading = true;
          state.error = null;

        }
      )

      .addCase(
        collectWaste.fulfilled,
        (state, action) => {

          state.loading = false;

          const index =
            state.items.findIndex(
              (item) =>
                item.id ===
                action.payload.id
            );

          if (index !== -1) {

            state.items[index] =
              action.payload;

          }

        }
      )

      .addCase(
        collectWaste.rejected,
        (state, action) => {

          state.loading = false;

          state.error =
            action.payload;

        }
      )

      // ========================================
      // REQUEST INSPECTION
      // ========================================

      .addCase(
        requestInspection.pending,
        (state) => {

          state.error = null;

        }
      )

      .addCase(
        requestInspection.fulfilled,
        (state) => {

          state.error = null;

        }
      )

      .addCase(
        requestInspection.rejected,
        (state, action) => {

          state.error =
            action.payload;

        }
      )

      // ========================================
      // APPROVE INSPECTION
      // ========================================

      .addCase(
        approveInspection.pending,
        (state) => {

          state.loading = true;
          state.error = null;

        }
      )

      .addCase(
        approveInspection.fulfilled,
        (state, action) => {

          state.loading = false;

          const index =
            state.items.findIndex(
              (item) =>
                item.id ===
                action.payload.id
            );

          if (index !== -1) {

            state.items[index] =
              action.payload;

          }

        }
      )

      .addCase(
        approveInspection.rejected,
        (state, action) => {

          state.loading = false;

          state.error =
            action.payload;

        }
      );
  },
});

// ==========================================
// EXPORT REDUCER
// ==========================================
export default collectionSlice.reducer;