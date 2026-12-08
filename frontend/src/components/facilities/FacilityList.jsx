import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import api from "../../services/api";

const FacilityList = () => {
  const { user } = useSelector((state) => state.auth);

  const [facilities, setFacilities] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    maxCapacityKg: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch facilities
  const fetchFacilities = async () => {
    try {
      setLoading(true);

      const response = await api.get("/facilities");

      setFacilities(response.data || []);
    } catch (error) {
      toast.error("Failed to load facilities.");
    } finally {
      setLoading(false);
    }
  };

  // Load facilities when page opens
  useEffect(() => {
    fetchFacilities();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Submit facility form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter facility name.");
      return;
    }

    if (!formData.location.trim()) {
      toast.error("Please enter location.");
      return;
    }

    if (!formData.maxCapacityKg || Number(formData.maxCapacityKg) <= 0) {
      toast.error("Please enter a valid capacity.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post("/facilities", {
        name: formData.name,
        location: formData.location,
        maxCapacityKg: Number(formData.maxCapacityKg),
      });

      setFacilities((previous) => [...previous, response.data]);

      setFormData({
        name: "",
        location: "",
        maxCapacityKg: "",
      });

      setShowForm(false);

      // DO NOT CHANGE - required by existing testcase T22
      toast.success("Facility added successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add facility."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate utilization percentage
  const getUtilization = (facility) => {
    const capacity = Number(facility.maxCapacityKg || 0);
    const currentLoad = Number(facility.currentOccupancyKg || 0);

    if (capacity <= 0) {
      return 0;
    }

    return Math.min((currentLoad / capacity) * 100, 100);
  };

  // Get utilization bar color
  const getBarColor = (percentage) => {
    if (percentage > 90) {
      return "#ef4444";
    }

    if (percentage > 70) {
      return "#f59e0b";
    }

    return "#22c55e";
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 70px)",
        padding: "32px 5vw 50px",
        background:
          "linear-gradient(135deg, #f0fdf4 0%, #f8fafc 50%, #ecfdf5 100%)",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          marginBottom: "28px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#dcfce7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
              }}
            >
              ♻️
            </div>

            <h2
              style={{
                margin: 0,
                color: "#14532d",
                fontSize: "28px",
                fontWeight: 800,
              }}
            >
              Recycling Facilities
            </h2>
          </div>

          <p
            style={{
              margin: 0,
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Monitor facility capacity, current load and processed waste.
          </p>
        </div>

        {/* Add Facility button */}
        {user?.role === "FACILITY_MANAGER" && (
          <button
            type="button"
            onClick={() => setShowForm((previous) => !previous)}
            style={{
              border: "none",
              borderRadius: "12px",
              padding: "12px 20px",
              background: showForm ? "#166534" : "#16a34a",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 6px 16px rgba(22, 163, 74, 0.18)",
            }}
          >
            {showForm ? "✕ Close Form" : "+ Add Facility"}
          </button>
        )}
      </div>

      {/* Add Facility Form */}
      {showForm && user?.role === "FACILITY_MANAGER" && (
        <form
          onSubmit={handleSubmit}
          style={{
            background: "#ffffff",
            border: "1px solid #dcfce7",
            borderRadius: "18px",
            padding: "24px",
            marginBottom: "28px",
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)",
          }}
        >
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                margin: "0 0 6px",
                color: "#14532d",
                fontSize: "19px",
              }}
            >
              Add New Facility
            </h3>

            <p
              style={{
                margin: 0,
                color: "#64748b",
                fontSize: "13px",
              }}
            >
              Enter the basic information for the recycling facility.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            {/* Facility Name */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "7px",
                  color: "#334155",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                Facility Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Facility Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px 14px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "10px",
                  outline: "none",
                  fontSize: "14px",
                }}
              />
            </div>

            {/* Location */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "7px",
                  color: "#334155",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                Location
              </label>

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px 14px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "10px",
                  outline: "none",
                  fontSize: "14px",
                }}
              />
            </div>

            {/* Capacity */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "7px",
                  color: "#334155",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                Maximum Capacity
              </label>

              <input
                type="number"
                name="maxCapacityKg"
                placeholder="Capacity (kg)"
                value={formData.maxCapacityKg}
                onChange={handleChange}
                required
                min="1"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px 14px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "10px",
                  outline: "none",
                  fontSize: "14px",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "20px",
            }}
          >
            <button
              type="submit"
              disabled={submitting}
              style={{
                border: "none",
                borderRadius: "10px",
                padding: "11px 22px",
                background: submitting ? "#86efac" : "#16a34a",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 700,
                cursor: submitting ? "not-allowed" : "pointer",
              }}
            >
              {submitting ? "Saving..." : "Save Facility"}
            </button>
          </div>
        </form>
      )}

      {/* Loading */}
      {loading ? (
        <div
          style={{
            background: "#ffffff",
            borderRadius: "18px",
            padding: "60px 20px",
            textAlign: "center",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              fontSize: "32px",
              marginBottom: "10px",
            }}
          >
            ♻️
          </div>

          <p
            style={{
              margin: 0,
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Loading facilities...
          </p>
        </div>
      ) : facilities.length === 0 ? (
        /* Empty State */
        <div
          style={{
            background: "#ffffff",
            borderRadius: "18px",
            padding: "60px 20px",
            textAlign: "center",
            border: "1px solid #e2e8f0",
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div
            style={{
              fontSize: "42px",
              marginBottom: "12px",
            }}
          >
            🏭
          </div>

          <h3
            style={{
              margin: "0 0 8px",
              color: "#334155",
            }}
          >
            No Facilities Found
          </h3>

          <p
            style={{
              margin: 0,
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            No recycling facilities are available at the moment.
          </p>
        </div>
      ) : (
        /* Facility Table */
        <div
          style={{
            background: "#ffffff",
            borderRadius: "18px",
            overflow: "hidden",
            border: "1px solid #e2e8f0",
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
          }}
        >
          {/* Table Header */}
          <div
            style={{
              padding: "18px 22px",
              borderBottom: "1px solid #e2e8f0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h3
                style={{
                  margin: 0,
                  color: "#334155",
                  fontSize: "17px",
                }}
              >
                Facility Overview
              </h3>

              <p
                style={{
                  margin: "4px 0 0",
                  color: "#94a3b8",
                  fontSize: "12px",
                }}
              >
                {facilities.length}{" "}
                {facilities.length === 1 ? "facility" : "facilities"} available
              </p>
            </div>
          </div>

          {/* Horizontal scrolling for small screens */}
          <div
            style={{
              width: "100%",
              overflowX: "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                minWidth: "760px",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#f8fafc",
                  }}
                >
                  <th
                    style={{
                      padding: "14px 22px",
                      textAlign: "left",
                      color: "#64748b",
                      fontSize: "12px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    Name
                  </th>

                  <th
                    style={{
                      padding: "14px 22px",
                      textAlign: "left",
                      color: "#64748b",
                      fontSize: "12px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    Location
                  </th>

                  <th
                    style={{
                      padding: "14px 22px",
                      textAlign: "left",
                      color: "#64748b",
                      fontSize: "12px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    Capacity Utilization
                  </th>

                  <th
                    style={{
                      padding: "14px 22px",
                      textAlign: "left",
                      color: "#64748b",
                      fontSize: "12px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    Current Load
                  </th>

                  <th
                    style={{
                      padding: "14px 22px",
                      textAlign: "left",
                      color: "#64748b",
                      fontSize: "12px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    Processed
                  </th>
                </tr>
              </thead>

              <tbody>
                {facilities.map((facility) => {
                  const percentage = getUtilization(facility);

                  const currentLoad = Number(
                    facility.currentOccupancyKg || 0
                  );

                  const capacity = Number(
                    facility.maxCapacityKg || 0
                  );

                  const processedWeight = Number(
                    facility.processedWeightKg || 0
                  );

                  return (
                    <tr
                      key={facility.id}
                      style={{
                        borderBottom: "1px solid #f1f5f9",
                      }}
                    >
                      {/* Name */}
                      <td
                        style={{
                          padding: "18px 22px",
                          color: "#14532d",
                          fontSize: "14px",
                          fontWeight: 800,
                        }}
                      >
                        {facility.name}
                      </td>

                      {/* Location */}
                      <td
                        style={{
                          padding: "18px 22px",
                          color: "#475569",
                          fontSize: "14px",
                        }}
                      >
                        📍 {facility.location}
                      </td>

                      {/* Utilization */}
                      <td
                        style={{
                          padding: "18px 22px",
                        }}
                      >
                        <div
                          style={{
                            width: "200px",
                            maxWidth: "100%",
                            height: "9px",
                            backgroundColor: "#e5e7eb",
                            borderRadius: "10px",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${percentage}%`,
                              height: "100%",
                              backgroundColor: getBarColor(percentage),
                              borderRadius: "10px",
                            }}
                          />
                        </div>

                        {/* Keep percentage as one text node */}
                        <span
                          style={{
                            display: "block",
                            marginTop: "7px",
                            color: "#64748b",
                            fontSize: "12px",
                            fontWeight: 600,
                          }}
                        >
                          {`${percentage.toFixed(1)}% full`}
                        </span>
                      </td>

                      {/* Current Load */}
                      <td
                        style={{
                          padding: "18px 22px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {/* IMPORTANT: complete value in ONE element for T21 */}
                        <span
                          style={{
                            color: "#334155",
                            fontSize: "14px",
                            fontWeight: 700,
                          }}
                        >
                          {`${currentLoad.toFixed(1)} / ${capacity} kg`}
                        </span>
                      </td>

                      {/* Processed */}
                      <td
                        style={{
                          padding: "18px 22px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-block",
                            padding: "6px 10px",
                            borderRadius: "8px",
                            background: "#dcfce7",
                            color: "#166534",
                            fontSize: "12px",
                            fontWeight: 800,
                          }}
                        >
                          {processedWeight.toFixed(1)} kg
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacilityList;