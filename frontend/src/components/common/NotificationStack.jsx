import React from "react";

const NotificationStack = ({ notifications }) => {
  if (!notifications || notifications.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 1000
      }}
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          style={{
            padding: "12px 18px",
            borderRadius: "6px",
            color: "white",
            backgroundColor:
              notification.type === "success"
                ? "#10b981"
                : "#ef4444"
          }}
        >
          {notification.message}
        </div>
      ))}
    </div>
  );
};

export default NotificationStack;