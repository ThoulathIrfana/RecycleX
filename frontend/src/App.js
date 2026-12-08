import React from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useSelector } from "react-redux";

import Login from "./components/Login";
import Register from "./components/Register";
import Navbar from "./components/layout/Navbar";
import CollectionList from "./components/collections/CollectionList";
import FacilityList from "./components/facilities/FacilityList";
import ProcessingList from "./components/processing/ProcessingList";
import RewardsPage from "./pages/RewardsPage";
import StatCards from "./components/dashboard/StatCards";
import ErrorHandler from "./components/ErrorHandler";

function App() {
  const { isAuthenticated } = useSelector(
    (state) => state.auth
  );

  return (
    <>
      {isAuthenticated && <Navbar />}

      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <Login />
            )
          }
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <Register />
            )
          }
        />

        {/* DASHBOARD */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <StatCards />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* COLLECTIONS */}
        <Route
          path="/collections"
          element={
            isAuthenticated ? (
              <CollectionList />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* FACILITIES */}
        <Route
          path="/facilities"
          element={
            isAuthenticated ? (
              <FacilityList />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* PROCESSING */}
        <Route
          path="/processing"
          element={
            isAuthenticated ? (
              <ProcessingList />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* REWARDS */}
        <Route
          path="/rewards"
          element={
            isAuthenticated ? (
              <RewardsPage />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* UNKNOWN URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      <ErrorHandler />
    </>
  );
}

export default App;