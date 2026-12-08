import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../services/api";

const ProcessingList = () => {
  const [facilities, setFacilities] = useState([]);
  const [items, setItems] = useState([]);
  const [batches, setBatches] = useState([]);

  const [selectedFacility, setSelectedFacility] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [
        itemsResponse,
        batchesResponse,
        facilitiesResponse
      ] = await Promise.all([
        api.get("/processing/all-items"),
        api.get("/processing/batches"),
        api.get("/facilities")
      ]);

      setItems(itemsResponse.data);
      setBatches(batchesResponse.data);
      setFacilities(facilitiesResponse.data);
    } catch (error) {
      toast.error("Failed to load processing data.");
    } finally {
      setLoading(false);
    }
  };

  const handleItemChange = (itemId) => {
    setSelectedItems((previous) => {
      if (previous.includes(itemId)) {
        return previous.filter((id) => id !== itemId);
      }

      return [...previous, itemId];
    });
  };

  const createBatch = async () => {
    if (!selectedFacility) {
      toast.error("Please select a facility.");
      return;
    }

    if (selectedItems.length === 0) {
      toast.error("Please select at least one item.");
      return;
    }

    try {
      await api.post("/processing/batch", {
        facilityId: Number(selectedFacility),
        itemIds: selectedItems
      });

      toast.success("Processing batch created!");

      setSelectedFacility("");
      setSelectedItems([]);

      loadData();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to create processing batch."
      );
    }
  };

  const completeBatch = async (id) => {
    try {
      await api.put(
        `/processing/batch/${id}/complete`
      );

      toast.success(
        "Batch processing completed!"
      );

      loadData();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to complete batch."
      );
    }
  };

  const getStatusStyle = (status) => {
    if (status === "IN_PROGRESS") {
      return {
        background: "#fef3c7",
        color: "#b45309"
      };
    }

    if (
      status === "COMPLETED" ||
      status === "APPROVED"
    ) {
      return {
        background: "#dcfce7",
        color: "#15803d"
      };
    }

    return {
      background: "#e2e8f0",
      color: "#475569"
    };
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "calc(100vh - 70px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(180deg, #f7fcf8, #f1f8f3)"
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: "#64748b"
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              margin: "0 auto 15px",
              borderRadius: "50%",
              border: "4px solid #dcfce7",
              borderTopColor: "#22c55e",
              animation: "processingSpin 0.8s linear infinite"
            }}
          />

          <p
            style={{
              margin: 0,
              fontSize: "13px",
              fontWeight: 600
            }}
          >
            Loading processing data...
          </p>

          <style>
            {`
              @keyframes processingSpin {
                to {
                  transform: rotate(360deg);
                }
              }
            `}
          </style>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "calc(100vh - 70px)",
        padding: "32px 5vw 50px",
        boxSizing: "border-box",
        background:
          "linear-gradient(180deg, #f7fcf8 0%, #f1f8f3 100%)"
      }}
    >
      {/* ================= HEADER ================= */}

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px"
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              flexShrink: 0,
              borderRadius: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(135deg, #dcfce7, #bbf7d0)",
              color: "#15803d",
              fontSize: "25px",
              boxShadow:
                "0 8px 20px rgba(22,163,74,0.12)"
            }}
          >
            ⚙️
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                color: "#14532d",
                fontSize: "clamp(24px, 2.5vw, 32px)",
                fontWeight: 800,
                letterSpacing: "-0.5px"
              }}
            >
              Processing Management
            </h2>

            <p
              style={{
                margin: "6px 0 0",
                color: "#64748b",
                fontSize: "13px"
              }}
            >
              Create processing batches and monitor
              recycling progress.
            </p>
          </div>
        </div>

        <div
          style={{
            padding: "9px 14px",
            borderRadius: "20px",
            background: "#ecfdf5",
            color: "#15803d",
            fontSize: "11px",
            fontWeight: 700,
            whiteSpace: "nowrap"
          }}
        >
          {batches.length}{" "}
          {batches.length === 1
            ? "Batch"
            : "Batches"}
        </div>
      </div>

      {/* ================= MAIN GRID ================= */}

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns:
            "minmax(0, 1fr) minmax(0, 1fr)",
          gap: "24px"
        }}
      >
        {/* ================= LEFT PANEL ================= */}

        <div
          style={{
            background: "#ffffff",
            border:
              "1px solid #e5eee8",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow:
              "0 12px 35px rgba(15,23,42,0.06)"
          }}
        >
          {/* Panel Header */}

          <div
            style={{
              padding: "22px 25px",
              borderBottom:
                "1px solid #edf2ef"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "11px"
              }}
            >
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#ecfdf5",
                  color: "#16a34a",
                  fontSize: "18px"
                }}
              >
                ♻
              </div>

              <div>
                <h3
                  style={{
                    margin: 0,
                    color: "#166534",
                    fontSize: "17px"
                  }}
                >
                  Create New Processing Batch
                </h3>

                <p
                  style={{
                    margin: "4px 0 0",
                    color: "#94a3b8",
                    fontSize: "11px"
                  }}
                >
                  Select a facility and approved
                  waste items.
                </p>
              </div>
            </div>
          </div>

          {/* Panel Content */}

          <div
            style={{
              padding: "25px"
            }}
          >
            {/* Facility */}

            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#334155",
                fontSize: "12px",
                fontWeight: 700
              }}
            >
              Select Facility
            </label>

            <select
              value={selectedFacility}
              onChange={(e) =>
                setSelectedFacility(
                  e.target.value
                )
              }
              style={{
                width: "100%",
                height: "47px",
                padding: "0 14px",
                border:
                  "1px solid #dbe4df",
                borderRadius: "11px",
                outline: "none",
                background: "#f8faf9",
                color: selectedFacility
                  ? "#334155"
                  : "#94a3b8",
                fontSize: "13px",
                cursor: "pointer",
                boxSizing: "border-box"
              }}
            >
              <option value="">
                Select Facility
              </option>

              {facilities.map((facility) => (
                <option
                  key={facility.id}
                  value={facility.id}
                >
                  {facility.name}
                </option>
              ))}
            </select>

            {/* Items Header */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "27px",
                marginBottom: "12px"
              }}
            >
              <h4
                style={{
                  margin: 0,
                  color: "#334155",
                  fontSize: "13px"
                }}
              >
                Select Approved Items
              </h4>

              <span
                style={{
                  padding: "5px 9px",
                  borderRadius: "15px",
                  background:
                    selectedItems.length > 0
                      ? "#dcfce7"
                      : "#f1f5f9",
                  color:
                    selectedItems.length > 0
                      ? "#15803d"
                      : "#64748b",
                  fontSize: "10px",
                  fontWeight: 700
                }}
              >
                {selectedItems.length} selected
              </span>
            </div>

            {/* Items */}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                maxHeight: "330px",
                overflowY: "auto",
                paddingRight: "3px"
              }}
            >
              {items.length === 0 ? (
                <div
                  style={{
                    padding: "30px 15px",
                    textAlign: "center",
                    borderRadius: "12px",
                    background: "#f8faf9",
                    color: "#94a3b8",
                    fontSize: "12px"
                  }}
                >
                  No processing items available.
                </div>
              ) : (
                items.map((item) => {
                  const isApproved =
                    item.request?.status ===
                    "APPROVED";

                  const isSelected =
                    selectedItems.includes(
                      item.id
                    );

                  return (
                    <label
                      key={item.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "13px 14px",
                        borderRadius: "12px",
                        border: isSelected
                          ? "1px solid #86efac"
                          : "1px solid #edf2ef",
                        background:
                          isSelected
                            ? "#f0fdf4"
                            : isApproved
                            ? "#ffffff"
                            : "#f8fafc",
                        cursor: isApproved
                          ? "pointer"
                          : "not-allowed",
                        opacity: isApproved
                          ? 1
                          : 0.55,
                        transition:
                          "all 0.2s ease"
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        disabled={!isApproved}
                        onChange={() =>
                          handleItemChange(
                            item.id
                          )
                        }
                        style={{
                          width: "17px",
                          height: "17px",
                          accentColor: "#22c55e",
                          cursor: isApproved
                            ? "pointer"
                            : "not-allowed"
                        }}
                      />

                      <div
                        style={{
                          flex: 1,
                          minWidth: 0
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent:
                              "space-between",
                            gap: "10px"
                          }}
                        >
                          <span
                            style={{
                              color: "#334155",
                              fontSize: "12px",
                              fontWeight: 700
                            }}
                          >
                            Item #{item.id}
                          </span>

                          {isApproved ? (
                            <span
                              style={{
                                padding:
                                  "4px 8px",
                                borderRadius:
                                  "12px",
                                background:
                                  "#dcfce7",
                                color:
                                  "#15803d",
                                fontSize:
                                  "9px",
                                fontWeight: 700
                              }}
                            >
                              APPROVED
                            </span>
                          ) : (
                            <span
                              style={{
                                padding:
                                  "4px 8px",
                                borderRadius:
                                  "12px",
                                background:
                                  "#f1f5f9",
                                color:
                                  "#64748b",
                                fontSize:
                                  "9px",
                                fontWeight: 700
                              }}
                            >
                              NOT APPROVED
                            </span>
                          )}
                        </div>

                        <div
                          style={{
                            marginTop: "5px",
                            color: "#64748b",
                            fontSize: "11px"
                          }}
                        >
                          {item.materialType}{" "}
                          •{" "}
                          {item.actualWeight ||
                            0}{" "}
                          kg
                        </div>
                      </div>
                    </label>
                  );
                })
              )}
            </div>

            {/* Selected Summary */}

            {selectedItems.length > 0 && (
              <div
                style={{
                  marginTop: "16px",
                  padding: "11px 13px",
                  borderRadius: "10px",
                  background: "#f0fdf4",
                  color: "#166534",
                  fontSize: "11px",
                  fontWeight: 600
                }}
              >
                ✓ {selectedItems.length} item
                {selectedItems.length !== 1
                  ? "s"
                  : ""}{" "}
                selected for processing
              </div>
            )}

            {/* Start Button */}

            <button
              type="button"
              onClick={createBatch}
              style={{
                width: "100%",
                height: "50px",
                marginTop: "20px",
                border: "none",
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg, #22c55e, #15803d)",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow:
                  "0 9px 20px rgba(22,163,74,0.20)"
              }}
            >
              Start Processing Selected (
              {selectedItems.length})
            </button>
          </div>
        </div>

        {/* ================= RIGHT PANEL ================= */}

        <div
          style={{
            background: "#ffffff",
            border:
              "1px solid #e5eee8",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow:
              "0 12px 35px rgba(15,23,42,0.06)"
          }}
        >
          {/* Header */}

          <div
            style={{
              padding: "22px 25px",
              borderBottom:
                "1px solid #edf2ef",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            <div>
              <h3
                style={{
                  margin: 0,
                  color: "#166534",
                  fontSize: "17px"
                }}
              >
                Active & Recent Batches
              </h3>

              <p
                style={{
                  margin: "4px 0 0",
                  color: "#94a3b8",
                  fontSize: "11px"
                }}
              >
                Monitor processing status and
                batch details.
              </p>
            </div>

            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#ecfdf5",
                color: "#16a34a",
                fontSize: "18px"
              }}
            >
              📦
            </div>
          </div>

          {/* Batches */}

          <div
            style={{
              padding: "20px",
              maxHeight: "620px",
              overflowY: "auto"
            }}
          >
            {batches.length === 0 ? (
              <div
                style={{
                  minHeight: "300px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                }}
              >
                <div
                  style={{
                    width: "65px",
                    height: "65px",
                    borderRadius: "20px",
                    background: "#ecfdf5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    marginBottom: "15px"
                  }}
                >
                  📦
                </div>

                <h3
                  style={{
                    margin: 0,
                    color: "#334155",
                    fontSize: "16px"
                  }}
                >
                  No processing batches
                </h3>

                <p
                  style={{
                    margin: "7px 0 0",
                    color: "#94a3b8",
                    fontSize: "12px"
                  }}
                >
                  Create a batch from approved
                  waste items.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "13px"
                }}
              >
                {batches.map((batch) => {
                  const statusStyle =
                    getStatusStyle(
                      batch.status
                    );

                  return (
                    <div
                      key={batch.id}
                      style={{
                        padding: "18px",
                        border:
                          "1px solid #e5eee8",
                        borderRadius: "15px",
                        background:
                          "#fbfefc"
                      }}
                    >
                      {/* Batch Top */}

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent:
                            "space-between",
                          gap: "10px",
                          marginBottom:
                            "15px"
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems:
                              "center",
                            gap: "9px"
                          }}
                        >
                          <div
                            style={{
                              width: "34px",
                              height: "34px",
                              borderRadius:
                                "9px",
                              background:
                                "#ecfdf5",
                              color:
                                "#16a34a",
                              display: "flex",
                              alignItems:
                                "center",
                              justifyContent:
                                "center",
                              fontSize: "15px"
                            }}
                          >
                            #
                          </div>

                          <h4
                            style={{
                              margin: 0,
                              color:
                                "#334155",
                              fontSize:
                                "14px"
                            }}
                          >
                            Batch #{batch.id}
                          </h4>
                        </div>

                        <span
                          style={{
                            padding:
                              "6px 10px",
                            borderRadius:
                              "20px",
                            background:
                              statusStyle.background,
                            color:
                              statusStyle.color,
                            fontSize:
                              "9px",
                            fontWeight: 800
                          }}
                        >
                          {batch.status}
                        </span>
                      </div>

                      {/* Details */}

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "1fr 1fr",
                          gap: "12px",
                          padding:
                            "14px",
                          borderRadius:
                            "11px",
                          background:
                            "#f8faf9"
                        }}
                      >
                        <div>
                          <div
                            style={{
                              color:
                                "#94a3b8",
                              fontSize:
                                "9px",
                              textTransform:
                                "uppercase",
                              fontWeight:
                                700,
                              marginBottom:
                                "4px"
                            }}
                          >
                            Facility
                          </div>

                          <div
                            style={{
                              color:
                                "#334155",
                              fontSize:
                                "11px",
                              fontWeight:
                                600
                            }}
                          >
                            🏭{" "}
                            {batch.facility
                              ?.name ||
                              "Unknown"}
                          </div>
                        </div>

                        <div>
                          <div
                            style={{
                              color:
                                "#94a3b8",
                              fontSize:
                                "9px",
                              textTransform:
                                "uppercase",
                              fontWeight:
                                700,
                              marginBottom:
                                "4px"
                            }}
                          >
                            Weight
                          </div>

                          <div
                            style={{
                              color:
                                "#166534",
                              fontSize:
                                "11px",
                              fontWeight:
                                700
                            }}
                          >
                            ⚖{" "}
                            {batch.totalBatchWeight ||
                              0}{" "}
                            kg
                          </div>
                        </div>

                        <div
                          style={{
                            gridColumn:
                              "1 / -1"
                          }}
                        >
                          <div
                            style={{
                              color:
                                "#94a3b8",
                              fontSize:
                                "9px",
                              textTransform:
                                "uppercase",
                              fontWeight:
                                700,
                              marginBottom:
                                "4px"
                            }}
                          >
                            Start Date
                          </div>

                          <div
                            style={{
                              color:
                                "#64748b",
                              fontSize:
                                "11px",
                              fontWeight:
                                600
                            }}
                          >
                            📅{" "}
                            {batch.startDate ||
                              "-"}
                          </div>
                        </div>
                      </div>

                      {/* Complete Button */}

                      {batch.status ===
                        "IN_PROGRESS" && (
                        <button
                          type="button"
                          onClick={() =>
                            completeBatch(
                              batch.id
                            )
                          }
                          style={{
                            width: "100%",
                            height: "43px",
                            marginTop:
                              "13px",
                            border:
                              "1px solid #86efac",
                            borderRadius:
                              "10px",
                            background:
                              "#f0fdf4",
                            color:
                              "#15803d",
                            fontSize:
                              "11px",
                            fontWeight:
                              700,
                            cursor:
                              "pointer"
                          }}
                        >
                          ✓ Complete Processing
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= RESPONSIVE ================= */}

      <style>
        {`
          @media (max-width: 900px) {
            .processing-main-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 600px) {
            .processing-page {
              padding-left: 18px !important;
              padding-right: 18px !important;
            }

            .processing-header {
              flex-direction: column !important;
              align-items: flex-start !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default ProcessingList;