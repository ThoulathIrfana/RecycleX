import React from "react";

const AdminAnalytics = ({ stats }) => {
  if (!stats) {
    return null;
  }

  return (
    <div className="analytics-container">
      <h2>Master Analysis & System Insights</h2>

      {/* Facility Load Distribution */}
      <div className="analytics-section">
        <h3>Facility Load Distribution</h3>

        {stats.facilityUtilization?.map((facility) => {
          const percentage =
            facility.capacity > 0
              ? Math.min(
                  (facility.load / facility.capacity) * 100,
                  100
                )
              : 0;

          return (
            <div
              key={facility.name}
              className="facility-analysis"
            >
              <div>
                <strong>{facility.name}</strong>
                <span>
                  {facility.load} / {facility.capacity} kg
                </span>
              </div>

              <div className="capacity-bar">
                <div
                  className="capacity-fill"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor:
                      percentage > 80
                        ? "#ef4444"
                        : "#22c55e"
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Waste Material Composition */}
      <div className="analytics-section">
        <h3>Waste Material Composition</h3>

        {stats.materialDistribution &&
          Object.entries(
            stats.materialDistribution
          ).map(([material, weight]) => (
            <div
              key={material}
              className="material-row"
            >
              <span>{material}</span>
              <strong>{weight} kg</strong>
            </div>
          ))}
      </div>

      {/* Environmental Impact */}
      <div className="analytics-section">
        <h3>Global Environmental Impact</h3>

        <div className="impact-card">
          <h4>CO2 Emissions Prevented</h4>
          <p>
            {(
              (stats.totalWasteRecycled || 0) * 2.5
            ).toFixed(1)}
          </p>
        </div>

        <div className="impact-card">
          <h4>Landfill Acres Saved</h4>
          <p>
            {(
              (stats.totalWasteRecycled || 0) / 50
            ).toFixed(2)}
          </p>
        </div>

        <div className="impact-card">
          <h4>Energy Units Recovered</h4>
          <p>
            {(
              (stats.totalWasteRecycled || 0) * 15
            ).toFixed(1)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;