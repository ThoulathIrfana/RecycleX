import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCollections,
  fetchAgentCollections,
  fetchAllCollections,
  approveInspection,
} from "../../store/slices/collectionSlice";
import CollectionForm from "./CollectionForm";
import api from "../../services/api";
import { toast } from "react-hot-toast";

const CollectionList = () => {
  const dispatch = useDispatch();

  const { user } = useSelector(
    (state) => state.auth
  );

  const { items = [], loading } = useSelector(
    (state) => state.collections
  );

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [agents, setAgents] = useState([]);
  const [facilities, setFacilities] = useState([]);

  const [selectedAgent, setSelectedAgent] =
    useState({});

  const [selectedFacility, setSelectedFacility] =
    useState({});

  const [processingId, setProcessingId] =
    useState(null);

  // =========================================================
  // LOAD COLLECTION REQUESTS
  // =========================================================

  useEffect(() => {
    if (!user) return;

    if (user.role === "COLLECTION_AGENT") {
      dispatch(
        fetchAgentCollections(user.id)
      );
    } else if (
      user.role === "FACILITY_MANAGER" ||
      user.role === "RECYCLING_COORDINATOR"
    ) {
      dispatch(fetchAllCollections());
    } else {
      dispatch(fetchCollections(user.id));
    }
  }, [dispatch, user]);

  // =========================================================
  // AUTO REFRESH COLLECTION AGENT REQUESTS
  // =========================================================

  useEffect(() => {
    if (
      !user ||
      user.role !== "COLLECTION_AGENT"
    ) {
      return;
    }

    const interval = setInterval(() => {
      dispatch(
        fetchAgentCollections(user.id)
      );
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [dispatch, user]);

  // =========================================================
  // LOAD COLLECTION AGENTS
  // =========================================================

  useEffect(() => {
    if (
      user?.role !==
      "RECYCLING_COORDINATOR"
    ) {
      return;
    }

    const loadAgents = async () => {
      try {
        const response = await api.get(
          "/collections/agents"
        );

        setAgents(response.data || []);
      } catch (error) {
        console.error(
          "Failed to load collection agents:",
          error
        );

        toast.error(
          "Failed to load collection agents"
        );
      }
    };

    loadAgents();
  }, [user]);

  // =========================================================
  // LOAD RECYCLING FACILITIES
  // =========================================================

  useEffect(() => {
    if (
      user?.role !== "COLLECTION_AGENT"
    ) {
      return;
    }

    const loadFacilities = async () => {
      try {
        const response = await api.get(
          "/facilities"
        );

        setFacilities(response.data || []);
      } catch (error) {
        console.error(
          "Failed to load recycling facilities:",
          error
        );

        toast.error(
          "Failed to load recycling facilities"
        );
      }
    };

    loadFacilities();
  }, [user]);

  // =========================================================
  // EDIT REQUEST
  // =========================================================

  const handleEdit = (id) => {
    setEditId(id);
    setShowForm(true);
  };

  // =========================================================
  // DELETE REQUEST
  // =========================================================

  const handleDelete = async (id) => {
    try {
      await api.delete(
        `/collections/${id}`
      );

      toast.success(
        "CollectionRequest deleted successfully."
      );

      if (
        user?.role === "CONTRIBUTOR"
      ) {
        await dispatch(
          fetchCollections(user.id)
        ).unwrap();
      }
    } catch (error) {
      console.error(
        "Delete failed:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to delete collection request."
      );
    }
  };

  // =========================================================
  // APPROVE INSPECTION
  // =========================================================

  const handleApprove = async (id) => {
    try {
      setProcessingId(id);

      await dispatch(
        approveInspection(id)
      ).unwrap();

      toast.success(
        "Inspection approved successfully."
      );

      await dispatch(
        fetchAllCollections()
      ).unwrap();
    } catch (error) {
      console.error(
        "Approve inspection failed:",
        error
      );

      toast.error(
        error?.message ||
          error?.response?.data?.message ||
          "Failed to approve inspection."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // =========================================================
  // SELECT AGENT
  // =========================================================

  const handleAgentChange = (
    requestId,
    agentId
  ) => {
    setSelectedAgent((prev) => ({
      ...prev,
      [requestId]: agentId,
    }));
  };

  // =========================================================
  // SELECT FACILITY
  // =========================================================

  const handleFacilityChange = (
    requestId,
    facilityId
  ) => {
    setSelectedFacility((prev) => ({
      ...prev,
      [requestId]: facilityId,
    }));
  };

  // =========================================================
  // ASSIGN AGENT
  // =========================================================

  const handleAssignAgent = async (
    requestId
  ) => {
    const agentId =
      selectedAgent[requestId];

    if (!agentId) {
      toast.error(
        "Please select a collection agent"
      );
      return;
    }

    try {
      setProcessingId(requestId);

      await api.put(
        `/collections/${requestId}/assign?agentId=${agentId}`
      );

      toast.success(
        "Collection agent assigned successfully."
      );

      setSelectedAgent((prev) => ({
        ...prev,
        [requestId]: "",
      }));

      await dispatch(
        fetchAllCollections()
      ).unwrap();
    } catch (error) {
      console.error(
        "Assign agent failed:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to assign collection agent."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // =========================================================
  // COLLECT WASTE
  // =========================================================

  const handleCollect = async (
    requestId
  ) => {
    const facilityId =
      selectedFacility[requestId];

    if (!facilityId) {
      toast.error(
        "Please select a recycling facility."
      );
      return;
    }

    try {
      setProcessingId(requestId);

      await api.put(
        `/collections/${requestId}/collect?agentId=${user.id}&facilityId=${facilityId}`
      );

      toast.success(
        "Waste collected successfully."
      );

      setSelectedFacility((prev) => ({
        ...prev,
        [requestId]: "",
      }));

      await dispatch(
        fetchAgentCollections(user.id)
      ).unwrap();
    } catch (error) {
      console.error(
        "Collect failed:",
        error
      );

      const backendMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.response?.data ||
        error?.message;

      toast.error(
        typeof backendMessage === "string"
          ? backendMessage
          : "Failed to collect waste."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // =========================================================
  // REQUEST MANAGER INSPECTION
  // =========================================================

  const handleRequestInspection =
    async () => {
      try {
        setProcessingId("inspection");

        await api.post(
          `/collections/agent/${user.id}/request-inspection`
        );

        toast.success(
          "Manager inspection requested successfully."
        );

        await dispatch(
          fetchAgentCollections(user.id)
        ).unwrap();
      } catch (error) {
        console.error(
          "Request inspection failed:",
          error
        );

        toast.error(
          error?.response?.data?.message ||
            "Failed to request manager inspection."
        );
      } finally {
        setProcessingId(null);
      }
    };

  // =========================================================
  // CLOSE FORM + REFRESH LIST
  // =========================================================

  const closeForm = async () => {
    /*
     * Close the form immediately.
     */
    setShowForm(false);
    setEditId(null);

    /*
     * IMPORTANT FIX:
     *
     * After creating or updating a contributor's
     * collection request, fetch the latest data.
     *
     * This makes the new/updated value appear
     * immediately without leaving the page.
     */
    if (user?.role === "CONTRIBUTOR") {
      try {
        await dispatch(
          fetchCollections(user.id)
        ).unwrap();
      } catch (error) {
        console.error(
          "Failed to refresh collection requests:",
          error
        );

        toast.error(
          "Collection saved, but the list could not be refreshed."
        );
      }
    }
  };

  // =========================================================
  // CHECK ACTION
  // =========================================================

  const hasAction = (item) => {
    return (
      (
        user?.role === "CONTRIBUTOR" &&
        item.status === "SUBMITTED"
      ) ||
      (
        user?.role === "FACILITY_MANAGER" &&
        item.status === "UNDER_INSPECTION"
      ) ||
      (
        user?.role === "RECYCLING_COORDINATOR" &&
        item.status === "SUBMITTED"
      ) ||
      (
        user?.role === "COLLECTION_AGENT" &&
        item.status === "ASSIGNED"
      ) ||
      (
        user?.role === "COLLECTION_AGENT" &&
        item.status === "COLLECTED"
      )
    );
  };

  // =========================================================
  // STATUS STYLE
  // =========================================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "APPROVED":
        return {
          background: "#dcfce7",
          color: "#15803d",
        };

      case "COLLECTED":
        return {
          background: "#dbeafe",
          color: "#1d4ed8",
        };

      case "ASSIGNED":
        return {
          background: "#fef3c7",
          color: "#b45309",
        };

      case "UNDER_INSPECTION":
        return {
          background: "#f3e8ff",
          color: "#7e22ce",
        };

      case "SUBMITTED":
        return {
          background: "#e0f2fe",
          color: "#0369a1",
        };

      default:
        return {
          background: "#f1f5f9",
          color: "#64748b",
        };
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div
      style={{
        width: "100%",
        minHeight:
          "calc(100vh - 70px)",
        padding:
          "32px 5vw 50px",
        boxSizing: "border-box",
        background:
          "linear-gradient(180deg, #f7fcf8 0%, #f1f8f3 100%)",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          maxWidth: "1450px",
          margin: "0 auto 28px",
          display: "flex",
          alignItems: "center",
          justifyContent:
            "space-between",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(135deg, #dcfce7, #bbf7d0)",
              color: "#15803d",
              fontSize: "25px",
            }}
          >
            ♻
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                color: "#14532d",
                fontSize:
                  "clamp(24px, 2.5vw, 32px)",
                fontWeight: 800,
              }}
            >
              My Collection Requests
            </h2>

            <p
              style={{
                margin:
                  "6px 0 0",
                color: "#64748b",
                fontSize: "13px",
              }}
            >
              Manage waste collection
              requests throughout the
              recycling lifecycle.
            </p>
          </div>
        </div>

        <div
          style={{
            padding:
              "9px 14px",
            borderRadius: "20px",
            background:
              "#ecfdf5",
            color: "#15803d",
            fontSize: "10px",
            fontWeight: 800,
            whiteSpace:
              "nowrap",
          }}
        >
          {user?.role?.replaceAll(
            "_",
            " "
          )}
        </div>
      </div>

      {/* ACTION BAR */}

      {(user?.role ===
        "CONTRIBUTOR" ||
        user?.role ===
          "COLLECTION_AGENT") && (
        <div
          style={{
            maxWidth: "1450px",
            margin:
              "0 auto 20px",
            display: "flex",
            alignItems:
              "center",
            justifyContent:
              "space-between",
            gap: "15px",
            flexWrap:
              "wrap",
          }}
        >
          {user?.role ===
            "CONTRIBUTOR" && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setShowForm(true);
              }}
              style={{
                border: "none",
                borderRadius:
                  "12px",
                padding:
                  "13px 20px",
                background:
                  "linear-gradient(135deg, #22c55e, #15803d)",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 700,
                cursor:
                  "pointer",
              }}
            >
              + New Request
            </button>
          )}

          {user?.role ===
            "COLLECTION_AGENT" && (
            <button
              type="button"
              onClick={
                handleRequestInspection
              }
              disabled={
                processingId !==
                  null ||
                !items.some(
                  (item) =>
                    item.status ===
                    "COLLECTED"
                )
              }
              style={{
                border: "none",
                borderRadius:
                  "12px",
                padding:
                  "13px 20px",
                background:
                  "linear-gradient(135deg, #22c55e, #15803d)",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 700,
                cursor:
                  "pointer",
                opacity:
                  processingId !==
                    null ||
                  !items.some(
                    (item) =>
                      item.status ===
                      "COLLECTED"
                  )
                    ? 0.55
                    : 1,
              }}
            >
              {processingId ===
              "inspection"
                ? "Requesting..."
                : "Request Manager Inspection"}
            </button>
          )}

          <div
            style={{
              padding:
                "9px 13px",
              background:
                "#ffffff",
              border:
                "1px solid #e5eee8",
              borderRadius:
                "11px",
              color:
                "#64748b",
              fontSize:
                "11px",
            }}
          >
            {items.length}{" "}
            {items.length === 1
              ? "Request"
              : "Requests"}
          </div>
        </div>
      )}

      {/* LOADING */}

      {loading && (
        <div
          style={{
            maxWidth:
              "1450px",
            margin:
              "0 auto 18px",
            padding:
              "12px 16px",
            borderRadius:
              "10px",
            background:
              "#ecfdf5",
            color:
              "#15803d",
            fontSize:
              "12px",
            fontWeight: 600,
          }}
        >
          Loading collection
          requests...
        </div>
      )}

      {/* TABLE CARD */}

      <div
        style={{
          maxWidth:
            "1450px",
          margin:
            "0 auto",
          background:
            "#ffffff",
          border:
            "1px solid #e5eee8",
          borderRadius:
            "20px",
          overflow:
            "hidden",
          boxShadow:
            "0 12px 35px rgba(15,23,42,0.06)",
        }}
      >
        {/* CARD HEADER */}

        <div
          style={{
            minHeight:
              "80px",
            padding:
              "20px 25px",
            display:
              "flex",
            alignItems:
              "center",
            justifyContent:
              "space-between",
            borderBottom:
              "1px solid #edf2ef",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                color:
                  "#166534",
                fontSize:
                  "17px",
              }}
            >
              Collection Overview
            </h3>

            <p
              style={{
                margin:
                  "5px 0 0",
                color:
                  "#94a3b8",
                fontSize:
                  "11px",
              }}
            >
              Track request status,
              schedules, estimates
              and available actions.
            </p>
          </div>

          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius:
                "10px",
              display:
                "flex",
              alignItems:
                "center",
              justifyContent:
                "center",
              background:
                "#ecfdf5",
              fontSize:
                "18px",
            }}
          >
            📋
          </div>
        </div>

        {/* EMPTY */}

        {!loading &&
        items.length === 0 ? (
          <div
            style={{
              minHeight:
                "300px",
              display:
                "flex",
              flexDirection:
                "column",
              alignItems:
                "center",
              justifyContent:
                "center",
              textAlign:
                "center",
              padding:
                "40px",
            }}
          >
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius:
                  "21px",
                display:
                  "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                background:
                  "#ecfdf5",
                color:
                  "#22c55e",
                fontSize:
                  "30px",
                marginBottom:
                  "15px",
              }}
            >
              ♻
            </div>

            <h3
              style={{
                margin: 0,
                color:
                  "#334155",
                fontSize:
                  "17px",
              }}
            >
              No collection
              requests
            </h3>

            <p
              style={{
                margin:
                  "7px 0 0",
                color:
                  "#94a3b8",
                fontSize:
                  "12px",
              }}
            >
              Collection requests
              will appear here
              when available.
            </p>
          </div>
        ) : (
          <div
            style={{
              width: "100%",
              overflowX:
                "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                minWidth:
                  "1050px",
                borderCollapse:
                  "collapse",
              }}
            >
              <thead>
                <tr>
                  {[
                    "ID",
                    "Pickup Address",
                    "Scheduled Date",
                    "Status",
                    "Estimate",
                    "Action",
                  ].map(
                    (heading) => (
                      <th
                        key={
                          heading
                        }
                        style={{
                          padding:
                            "15px 22px",
                          background:
                            "#f8faf9",
                          color:
                            "#64748b",
                          fontSize:
                            "10px",
                          fontWeight:
                            800,
                          textAlign:
                            "left",
                          textTransform:
                            "uppercase",
                          letterSpacing:
                            "0.6px",
                        }}
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {items.map(
                  (item) => {
                    const statusStyle =
                      getStatusStyle(
                        item.status
                      );

                    return (
                      <tr
                        key={
                          item.id
                        }
                      >
                        {/* ID */}

                        <td
                          style={{
                            padding:
                              "18px 22px",
                            borderBottom:
                              "1px solid #f0f4f1",
                          }}
                        >
                          <div
                            style={{
                              width:
                                "34px",
                              height:
                                "34px",
                              borderRadius:
                                "9px",
                              background:
                                "#ecfdf5",
                              color:
                                "#15803d",
                              display:
                                "flex",
                              alignItems:
                                "center",
                              justifyContent:
                                "center",
                              fontSize:
                                "12px",
                              fontWeight:
                                800,
                            }}
                          >
                            #{item.id}
                          </div>
                        </td>

                        {/* ADDRESS */}

                        <td
                          style={{
                            padding:
                              "18px 22px",
                            borderBottom:
                              "1px solid #f0f4f1",
                            maxWidth:
                              "260px",
                          }}
                        >
                          <div
                            style={{
                              display:
                                "flex",
                              alignItems:
                                "flex-start",
                              gap:
                                "6px",
                              color:
                                "#334155",
                              fontSize:
                                "12px",
                              fontWeight:
                                600,
                              lineHeight:
                                1.5,
                            }}
                          >
                            <span>
                              📍
                            </span>

                            <span>
                              {
                                item.pickupAddress
                              }
                            </span>
                          </div>
                        </td>

                        {/* DATE */}

                        <td
                          style={{
                            padding:
                              "18px 22px",
                            borderBottom:
                              "1px solid #f0f4f1",
                            color:
                              "#64748b",
                            fontSize:
                              "12px",
                            whiteSpace:
                              "nowrap",
                          }}
                        >
                          <span>
                            📅
                          </span>{" "}
                          <span>
                            {
                              item.scheduledDate
                            }
                          </span>
                        </td>

                        {/* STATUS */}

                        <td
                          style={{
                            padding:
                              "18px 22px",
                            borderBottom:
                              "1px solid #f0f4f1",
                          }}
                        >
                          <span
                            style={{
                              display:
                                "inline-flex",
                              alignItems:
                                "center",
                              padding:
                                "7px 11px",
                              borderRadius:
                                "20px",
                              background:
                                statusStyle.background,
                              color:
                                statusStyle.color,
                              fontSize:
                                "9px",
                              fontWeight:
                                800,
                            }}
                          >
                            {
                              item.status
                            }
                          </span>
                        </td>

                        {/* ESTIMATE */}

                        <td
                          style={{
                            padding:
                              "18px 22px",
                            borderBottom:
                              "1px solid #f0f4f1",
                            whiteSpace:
                              "nowrap",
                          }}
                        >
                          <strong
                            style={{
                              color:
                                "#166534",
                              fontSize:
                                "14px",
                            }}
                          >
                            {
                              item.totalWeightEstimate ||
                              0
                            }
                          </strong>

                          <span
                            style={{
                              marginLeft:
                                "4px",
                              color:
                                "#94a3b8",
                              fontSize:
                                "11px",
                            }}
                          >
                            kg
                          </span>
                        </td>

                        {/* ACTION */}

                        <td
                          style={{
                            padding:
                              "14px 22px",
                            borderBottom:
                              "1px solid #f0f4f1",
                            minWidth:
                              "220px",
                          }}
                        >
                          {/* CONTRIBUTOR */}

                          {user?.role ===
                            "CONTRIBUTOR" &&
                            item.status ===
                              "SUBMITTED" && (
                              <div
                                style={{
                                  display:
                                    "flex",
                                  gap:
                                    "7px",
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleEdit(
                                      item.id
                                    )
                                  }
                                  style={{
                                    padding:
                                      "8px 13px",
                                    border:
                                      "1px solid #bbf7d0",
                                    borderRadius:
                                      "9px",
                                    background:
                                      "#f0fdf4",
                                    color:
                                      "#15803d",
                                    fontSize:
                                      "10px",
                                    fontWeight:
                                      700,
                                    cursor:
                                      "pointer",
                                  }}
                                >
                                  ✏ Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDelete(
                                      item.id
                                    )
                                  }
                                  style={{
                                    padding:
                                      "8px 13px",
                                    border:
                                      "1px solid #fecdd3",
                                    borderRadius:
                                      "9px",
                                    background:
                                      "#fff1f2",
                                    color:
                                      "#be123c",
                                    fontSize:
                                      "10px",
                                    fontWeight:
                                      700,
                                    cursor:
                                      "pointer",
                                  }}
                                >
                                  🗑 Delete
                                </button>
                              </div>
                            )}

                          {/* FACILITY MANAGER */}

                          {user?.role ===
                            "FACILITY_MANAGER" &&
                            item.status ===
                              "UNDER_INSPECTION" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleApprove(
                                    item.id
                                  )
                                }
                                disabled={
                                  processingId ===
                                  item.id
                                }
                                style={{
                                  padding:
                                    "9px 15px",
                                  border:
                                    "none",
                                  borderRadius:
                                    "9px",
                                  background:
                                    "#dcfce7",
                                  color:
                                    "#15803d",
                                  fontSize:
                                    "10px",
                                  fontWeight:
                                    700,
                                  cursor:
                                    "pointer",
                                  opacity:
                                    processingId ===
                                    item.id
                                      ? 0.6
                                      : 1,
                                }}
                              >
                                {processingId ===
                                item.id
                                  ? "Approving..."
                                  : "✓ Approve"}
                              </button>
                            )}

                          {/* RECYCLING COORDINATOR */}

                          {user?.role ===
                            "RECYCLING_COORDINATOR" &&
                            item.status ===
                              "SUBMITTED" && (
                              <div
                                style={{
                                  display:
                                    "flex",
                                  alignItems:
                                    "center",
                                  gap:
                                    "7px",
                                }}
                              >
                                <select
                                  value={
                                    selectedAgent[
                                      item.id
                                    ] || ""
                                  }
                                  onChange={(
                                    e
                                  ) =>
                                    handleAgentChange(
                                      item.id,
                                      e.target.value
                                    )
                                  }
                                  disabled={
                                    processingId ===
                                    item.id
                                  }
                                  style={{
                                    height:
                                      "38px",
                                    padding:
                                      "0 9px",
                                    border:
                                      "1px solid #dbe4df",
                                    borderRadius:
                                      "9px",
                                    background:
                                      "#f8faf9",
                                    color:
                                      "#334155",
                                    fontSize:
                                      "10px",
                                    minWidth:
                                      "125px",
                                  }}
                                >
                                  <option value="">
                                    Select Agent
                                  </option>

                                  {agents.map(
                                    (
                                      agent
                                    ) => (
                                      <option
                                        key={
                                          agent.id
                                        }
                                        value={
                                          agent.id
                                        }
                                      >
                                        {
                                          agent.username
                                        }
                                      </option>
                                    )
                                  )}
                                </select>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAssignAgent(
                                      item.id
                                    )
                                  }
                                  disabled={
                                    processingId ===
                                      item.id ||
                                    !selectedAgent[
                                      item.id
                                    ]
                                  }
                                  style={{
                                    height:
                                      "38px",
                                    padding:
                                      "0 12px",
                                    border:
                                      "none",
                                    borderRadius:
                                      "9px",
                                    background:
                                      "#22c55e",
                                    color:
                                      "#fff",
                                    fontSize:
                                      "10px",
                                    fontWeight:
                                      700,
                                    cursor:
                                      "pointer",
                                    opacity:
                                      processingId ===
                                        item.id ||
                                      !selectedAgent[
                                        item.id
                                      ]
                                        ? 0.5
                                        : 1,
                                  }}
                                >
                                  {processingId ===
                                  item.id
                                    ? "Assigning..."
                                    : "Assign"}
                                </button>
                              </div>
                            )}

                          {/* COLLECTION AGENT */}

                          {user?.role ===
                            "COLLECTION_AGENT" &&
                            item.status ===
                              "ASSIGNED" && (
                              <div
                                style={{
                                  display:
                                    "flex",
                                  alignItems:
                                    "center",
                                  gap:
                                    "7px",
                                }}
                              >
                                <select
                                  value={
                                    selectedFacility[
                                      item.id
                                    ] || ""
                                  }
                                  onChange={(
                                    e
                                  ) =>
                                    handleFacilityChange(
                                      item.id,
                                      e.target.value
                                    )
                                  }
                                  disabled={
                                    processingId ===
                                    item.id
                                  }
                                  style={{
                                    height:
                                      "38px",
                                    padding:
                                      "0 9px",
                                    border:
                                      "1px solid #dbe4df",
                                    borderRadius:
                                      "9px",
                                    background:
                                      "#f8faf9",
                                    color:
                                      "#334155",
                                    fontSize:
                                      "10px",
                                    minWidth:
                                      "135px",
                                  }}
                                >
                                  <option value="">
                                    Select Facility
                                  </option>

                                  {facilities.map(
                                    (
                                      facility
                                    ) => (
                                      <option
                                        key={
                                          facility.id
                                        }
                                        value={
                                          facility.id
                                        }
                                      >
                                        {
                                          facility.name
                                        }
                                      </option>
                                    )
                                  )}
                                </select>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCollect(
                                      item.id
                                    )
                                  }
                                  disabled={
                                    processingId ===
                                      item.id ||
                                    !selectedFacility[
                                      item.id
                                    ]
                                  }
                                  style={{
                                    height:
                                      "38px",
                                    padding:
                                      "0 13px",
                                    border:
                                      "none",
                                    borderRadius:
                                      "9px",
                                    background:
                                      "#22c55e",
                                    color:
                                      "#fff",
                                    fontSize:
                                      "10px",
                                    fontWeight:
                                      700,
                                    cursor:
                                      "pointer",
                                    opacity:
                                      processingId ===
                                        item.id ||
                                      !selectedFacility[
                                        item.id
                                      ]
                                        ? 0.5
                                        : 1,
                                  }}
                                >
                                  {processingId ===
                                  item.id
                                    ? "Collecting..."
                                    : "Collect"}
                                </button>
                              </div>
                            )}

                          {/* COLLECTED */}

                          {user?.role ===
                            "COLLECTION_AGENT" &&
                            item.status ===
                              "COLLECTED" && (
                              <button
                                type="button"
                                onClick={
                                  handleRequestInspection
                                }
                                disabled={
                                  processingId !==
                                  null
                                }
                                style={{
                                  padding:
                                    "9px 14px",
                                  border:
                                    "none",
                                  borderRadius:
                                    "9px",
                                  background:
                                    "#f0fdf4",
                                  color:
                                    "#15803d",
                                  fontSize:
                                    "10px",
                                  fontWeight:
                                    700,
                                  cursor:
                                    "pointer",
                                  opacity:
                                    processingId !==
                                    null
                                      ? 0.55
                                      : 1,
                                }}
                              >
                                {processingId !==
                                null
                                  ? "Requesting..."
                                  : "Request Inspection"}
                              </button>
                            )}

                          {/* NO ACTION */}

                          {!hasAction(item) && (
                            <span
                              style={{
                                color:
                                  "#cbd5e1",
                                fontSize:
                                  "16px",
                              }}
                            >
                              —
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* COLLECTION FORM */}

      {showForm && (
        <CollectionForm
          id={editId}
          onClose={closeForm}
        />
      )}
    </div>
  );
};

export default CollectionList;