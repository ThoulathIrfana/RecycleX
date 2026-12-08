import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import collectionReducer from "./slices/collectionSlice";
import facilityReducer from "./slices/facilitySlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    collections: collectionReducer,
    facilities: facilityReducer
  }
});

export default store;