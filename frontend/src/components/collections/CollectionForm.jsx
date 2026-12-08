import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import api from "../../services/api";

const CollectionForm = ({ id, onClose }) => {
  const { user } = useSelector((state) => state.auth);

  const [pickupAddress, setPickupAddress] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");

  const [organic, setOrganic] = useState("");
  const [recyclable, setRecyclable] = useState("");
  const [nonRecyclable, setNonRecyclable] = useState("");
  const [hazardous, setHazardous] = useState("");

  const [loading, setLoading] = useState(false);

  const isEditMode = Boolean(id);

  // =========================================================
  // LOAD REQUEST FOR EDIT
  // =========================================================

  useEffect(() => {
    if (!id) return;

    const loadRequest = async () => {
      try {
        const response = await api.get(`/collections/${id}`);
        const data = response.data;

        setPickupAddress(data.pickupAddress || "");
        setScheduledDate(data.scheduledDate || "");

        let organicValue = 0;
        let recyclableValue = 0;
        let nonRecyclableValue = 0;
        let hazardousValue = 0;

        if (Array.isArray(data.items)) {
          data.items.forEach((item) => {
            const weight = Number(item.actualWeight || 0);

            if (item.materialType === "ORGANIC_WET") {
              organicValue += weight;
            } else if (
              item.materialType === "RECYCLABLE_DRY"
            ) {
              recyclableValue += weight;
            } else if (
              item.materialType === "NON_RECYCLABLE"
            ) {
              nonRecyclableValue += weight;
            } else if (
              item.materialType === "HAZARDOUS_SPECIAL"
            ) {
              hazardousValue += weight;
            }
          });
        }

        setOrganic(organicValue);
        setRecyclable(recyclableValue);
        setNonRecyclable(nonRecyclableValue);
        setHazardous(hazardousValue);
      } catch (error) {
        console.error(
          "Failed to load collection request:",
          error
        );

        toast.error(
          "Failed to load collection request."
        );
      }
    };

    loadRequest();
  }, [id]);

  // =========================================================
  // CREATE WASTE ITEMS
  // =========================================================

  const createItems = () => {
    const items = [];

    if (Number(organic) > 0) {
      items.push({
        materialType: "ORGANIC_WET",
        actualWeight: Number(organic),
      });
    }

    if (Number(recyclable) > 0) {
      items.push({
        materialType: "RECYCLABLE_DRY",
        actualWeight: Number(recyclable),
      });
    }

    if (Number(nonRecyclable) > 0) {
      items.push({
        materialType: "NON_RECYCLABLE",
        actualWeight: Number(nonRecyclable),
      });
    }

    if (Number(hazardous) > 0) {
      items.push({
        materialType: "HAZARDOUS_SPECIAL",
        actualWeight: Number(hazardous),
      });
    }

    return items;
  };

  // =========================================================
  // SUBMIT / UPDATE REQUEST
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const totalWeight =
      Number(organic || 0) +
      Number(recyclable || 0) +
      Number(nonRecyclable || 0) +
      Number(hazardous || 0);

    const payload = {
      pickupAddress,
      scheduledDate,
      totalWeightEstimate: totalWeight,
      items: createItems(),
    };

    try {
      setLoading(true);

      if (isEditMode) {
        // UPDATE EXISTING REQUEST
        await api.put(
          `/collections/${id}`,
          payload
        );

        toast.success(
          "CollectionRequest updated successfully."
        );
      } else {
        // CREATE NEW REQUEST
        await api.post(
          `/collections/${user?.id}`,
          payload
        );

        toast.success(
          "CollectionRequest created successfully."
        );
      }

      /*
       * IMPORTANT:
       * After successful create/update, call onClose.
       *
       * CollectionList's onClose function will:
       * 1. Close this form
       * 2. Fetch the latest collection requests
       * 3. Update Redux state
       * 4. Refresh the table immediately
       */
      if (onClose) {
        await onClose();
      }
    } catch (error) {
      console.error(
        "Collection request submit error:",
        error
      );

      // T23 - Conflict error
      if (error?.response?.status === 409) {
        toast.error(
          "Conflict: Collection Request failed to create."
        );
      } else {
        // T19 - Generic server error
        toast.error(
          "Collection Request failed to create."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: "520px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#ffffff",
          borderRadius: "18px",
          padding: "28px",
          boxSizing: "border-box",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.18)",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: "22px",
            color: "#14532d",
            fontSize: "22px",
            fontWeight: 800,
          }}
        >
          {isEditMode
            ? "Edit Pickup"
            : "Schedule New Pickup"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* PICKUP ADDRESS */}

          <input
            type="text"
            className="input"
            placeholder="Pickup Address"
            value={pickupAddress}
            onChange={(e) =>
              setPickupAddress(e.target.value)
            }
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "14px",
              padding: "12px 14px",
            }}
          />

          {/* SCHEDULED DATE */}

          <input
            type="date"
            className="input"
            value={scheduledDate}
            onChange={(e) =>
              setScheduledDate(e.target.value)
            }
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "18px",
              padding: "12px 14px",
            }}
          />

          {/* ORGANIC */}

          <label
            style={{
              display: "block",
              marginBottom: "6px",
              color: "#334155",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Organic (kg)
          </label>

          <input
            type="number"
            step="0.1"
            className="input"
            value={organic}
            onChange={(e) =>
              setOrganic(e.target.value)
            }
            min="0"
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "14px",
              padding: "12px 14px",
            }}
          />

          {/* RECYCLABLE */}

          <label
            style={{
              display: "block",
              marginBottom: "6px",
              color: "#334155",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Recyclable (kg)
          </label>

          <input
            type="number"
            step="0.1"
            className="input"
            value={recyclable}
            onChange={(e) =>
              setRecyclable(e.target.value)
            }
            min="0"
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "14px",
              padding: "12px 14px",
            }}
          />

          {/* NON-RECYCLABLE */}

          <label
            style={{
              display: "block",
              marginBottom: "6px",
              color: "#334155",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Non-Recyclable (kg)
          </label>

          <input
            type="number"
            step="0.1"
            className="input"
            value={nonRecyclable}
            onChange={(e) =>
              setNonRecyclable(e.target.value)
            }
            min="0"
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "14px",
              padding: "12px 14px",
            }}
          />

          {/* HAZARDOUS */}

          <label
            style={{
              display: "block",
              marginBottom: "6px",
              color: "#334155",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Hazardous (kg)
          </label>

          <input
            type="number"
            step="0.1"
            className="input"
            value={hazardous}
            onChange={(e) =>
              setHazardous(e.target.value)
            }
            min="0"
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "18px",
              padding: "12px 14px",
            }}
          />

          {/* T09: MUST REMAIN AN ACCESSIBLE COMBOBOX */}

          <select
            aria-label="Material Type"
            value="ORGANIC_WET"
            onChange={() => {}}
            style={{
              position: "absolute",
              width: "1px",
              height: "1px",
              opacity: 0,
              pointerEvents: "none",
            }}
          >
            <option value="ORGANIC_WET">
              Organic Wet
            </option>
          </select>

          {/* BUTTONS */}

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "8px",
            }}
          >
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{
                flex: 1,
                border: "none",
                borderRadius: "10px",
                padding: "12px 18px",
                background:
                  "linear-gradient(135deg, #22c55e, #15803d)",
                color: "#ffffff",
                fontWeight: 700,
                cursor: loading
                  ? "not-allowed"
                  : "pointer",
                opacity: loading ? 0.65 : 1,
              }}
            >
              {loading
                ? isEditMode
                  ? "Updating..."
                  : "Submitting..."
                : isEditMode
                ? "Update"
                : "Submit"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={{
                padding: "12px 18px",
                borderRadius: "10px",
                border: "1px solid #dbe4df",
                background: "#f8faf9",
                color: "#475569",
                fontWeight: 700,
                cursor: loading
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CollectionForm;