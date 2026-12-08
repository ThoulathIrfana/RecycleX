import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "../../services/authService";

const savedUser = localStorage.getItem("recyclex_user");
const savedToken = localStorage.getItem("recyclex_token");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  isAuthenticated: !!savedToken,
  loading: false,
  error: null
};

// Login
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      return await authService.login(credentials);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Login failed"
      );
    }
  }
);

// Refresh user profile
export const refreshUser = createAsyncThunk(
  "auth/refreshUser",
  async (userId, { rejectWithValue }) => {
    try {
      const data = await authService.getProfile(userId);

      const oldUser = JSON.parse(
        localStorage.getItem("recyclex_user") || "{}"
      );

      const mergedUser = {
        ...oldUser,
        ...data
      };

      localStorage.setItem(
        "recyclex_user",
        JSON.stringify(mergedUser)
      );

      return mergedUser;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to refresh user"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      localStorage.removeItem("recyclex_token");
      localStorage.removeItem("recyclex_user");

      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    }
  },

  extraReducers: (builder) => {
    builder

      // Login - pending
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Login - success
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
        state.error = null;

        localStorage.setItem(
          "recyclex_token",
          action.payload.token
        );

        localStorage.setItem(
          "recyclex_user",
          JSON.stringify(action.payload)
        );
      })

      // Login - failed
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Refresh user - success
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })

      // Refresh user - failed
      .addCase(refreshUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;