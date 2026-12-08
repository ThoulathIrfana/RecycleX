import React from "react";
import { useSelector } from "react-redux";

const ErrorHandler = () => {
  const authError = useSelector(
    (state) => state.auth.error
  );

  const facilityError = useSelector(
    (state) => state.facilities.error
  );

  // Only show important global errors.
  // Collection errors are handled inside their respective pages
  // using toast messages.
  const error = authError || facilityError;

  if (!error) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 9999,
        maxWidth: "400px",
        background: "#fff1f2",
        color: "#be123c",
        border: "1px solid #fecdd3",
        padding: "14px 18px",
        borderRadius: "10px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
        fontSize: "14px",
        fontWeight: "500",
      }}
    >
      <strong>Error:</strong>{" "}
      {typeof error === "string"
        ? error
        : error?.message ||
          JSON.stringify(error)}
    </div>
  );
};

export default ErrorHandler;