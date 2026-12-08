import React from "react";

const CapacityBar = ({ used, total }) => {
  const percentage =
    total > 0
      ? Math.min((used / total) * 100, 100)
      : 0;

  let barColor = "#22c55e";

  if (percentage > 90) {
    barColor = "#ef4444";
  } else if (percentage > 70) {
    barColor = "#f59e0b";
  }

  return (
    <div>
      <div
        style={{
          width: "100%",
          height: "10px",
          backgroundColor: "#e5e7eb",
          borderRadius: "5px",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            backgroundColor: barColor,
            borderRadius: "5px"
          }}
        />
      </div>

      <span>
        {percentage.toFixed(1)}%
      </span>
    </div>
  );
};

export default CapacityBar;