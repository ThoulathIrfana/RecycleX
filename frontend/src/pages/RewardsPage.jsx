import React, { useState } from "react";
import { useSelector } from "react-redux";

const RewardsPage = () => {
  const { user } = useSelector((state) => state.auth);

  const [selectedOffer, setSelectedOffer] = useState(null);
  const [redeemedOffers, setRedeemedOffers] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  if (!user) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f3faf6",
          color: "#183d2d",
        }}
      >
        <div
          style={{
            width: "65px",
            height: "65px",
            borderRadius: "20px",
            background: "#e2f8ea",
            color: "#23975a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
          }}
        >
          ♻
        </div>

        <h2 style={{ margin: "16px 0 5px" }}>
          Please Login
        </h2>

        <p style={{ color: "#84968d" }}>
          Please login to view your rewards.
        </p>
      </div>
    );
  }

  const rewardPoints = Number(user.rewardPoints || 0);

  let rewardTier = "Bronze";

  if (rewardPoints > 500) {
    rewardTier = "Gold";
  } else if (rewardPoints > 100) {
    rewardTier = "Silver";
  }

  const co2Diverted = (rewardPoints * 0.12).toFixed(1);

  const offers = [
    {
      name: "Amazon Gift Card",
      points: 500,
      icon: "🎁",
      description:
        "Redeem your points for a shopping gift card.",
      color: "#fff0e4",
    },
    {
      name: "Local Store Voucher",
      points: 200,
      icon: "🏪",
      description:
        "Enjoy savings at participating local stores.",
      color: "#e6f2ff",
    },
    {
      name: "Eco-Product Kit",
      points: 1000,
      icon: "🌱",
      description:
        "Get a sustainable kit designed for greener living.",
      color: "#e1f8e9",
    },
  ];

  const handleRedeemClick = (offer) => {
    if (rewardPoints < offer.points) return;

    if (redeemedOffers.includes(offer.name)) return;

    setSelectedOffer(offer);
  };

  const handleConfirmRedeem = () => {
    if (!selectedOffer) return;

    setRedeemedOffers((prev) => [
      ...prev,
      selectedOffer.name,
    ]);

    setSuccessMessage(
      `${selectedOffer.name} redeemed successfully!`
    );

    setShowSuccess(true);
    setSelectedOffer(null);

    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "34px 42px 70px",
        background: "#f3faf6",
        color: "#183d2d",
        fontFamily:
          'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div
        style={{
          position: "relative",
          minHeight: "300px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: "50px 55px",
          borderRadius: "28px",
          background:
            "linear-gradient(110deg, #073c28 0%, #0b5739 48%, #16734a 100%)",
          boxShadow:
            "0 18px 50px rgba(16,83,52,0.16)",
        }}
      >

        <div
          style={{
            position: "absolute",
            width: "430px",
            height: "430px",
            right: "-150px",
            top: "-190px",
            borderRadius: "50%",
            background:
              "rgba(112,239,164,0.12)",
            filter: "blur(10px)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "720px",
          }}
        >

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              marginBottom: "20px",
              padding: "9px 15px",
              border:
                "1px solid rgba(255,255,255,0.18)",
              borderRadius: "999px",
              background:
                "rgba(255,255,255,0.08)",
              color:
                "rgba(255,255,255,0.86)",
              fontSize: "11px",
              fontWeight: "800",
              letterSpacing: "1.7px",
            }}
          >
            <span style={{ color: "#72eea3" }}>
              ✦
            </span>

            RECYCLEX REWARDS
          </div>

          <h1
            style={{
              margin: 0,
              color: "#fff",
              fontSize: "clamp(42px, 5vw, 66px)",
              lineHeight: "1.02",
              fontWeight: "500",
              letterSpacing: "-2.8px",
            }}
          >
            Turn your recycling
            <span
              style={{
                display: "block",
                color: "#75efa7",
                fontWeight: "800",
              }}
            >
              into rewards.
            </span>
          </h1>

          <p
            style={{
              maxWidth: "620px",
              margin: "22px 0 24px",
              color:
                "rgba(255,255,255,0.76)",
              fontSize: "15px",
              lineHeight: "1.7",
            }}
          >
            Keep recycling, earn points, and unlock
            meaningful rewards for your contribution
            to a greener future.
          </p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              padding: "9px 15px",
              border:
                "1px solid rgba(255,255,255,0.18)",
              borderRadius: "999px",
              background:
                "rgba(255,255,255,0.08)",
              color: "#fff",
              fontSize: "12px",
              fontWeight: "750",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#72efa3",
                boxShadow:
                  "0 0 0 5px rgba(114,239,163,0.12)",
              }}
            />

            {rewardTier} Member
          </div>
        </div>

        {/* Decorative recycle icon */}

        <div
          style={{
            position: "absolute",
            right: "70px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "250px",
            height: "250px",
            border:
              "1px solid rgba(142,242,177,0.18)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "175px",
              height: "175px",
              border:
                "1px solid rgba(142,242,177,0.22)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#78efaa",
              fontSize: "72px",
            }}
          >
            ♻
          </div>
        </div>
      </div>


      {/* =====================================================
          OVERVIEW CARDS
      ===================================================== */}

      <div
        style={{
          position: "relative",
          zIndex: 5,
          display: "grid",
          gridTemplateColumns:
            "1.35fr 1fr",
          gap: "20px",
          marginTop: "-35px",
          marginBottom: "28px",
        }}
      >

        {/* POINTS */}

        <div
          style={{
            minHeight: "180px",
            display: "flex",
            alignItems: "center",
            gap: "22px",
            padding: "28px",
            borderRadius: "24px",
            border:
              "1px solid #dcece4",
            background: "#fff",
            boxShadow:
              "0 14px 40px rgba(19,81,52,0.09)",
          }}
        >

          <div
            style={{
              width: "65px",
              height: "65px",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "20px",
              background:
                "linear-gradient(145deg,#dff9e9,#c7f1d8)",
              color: "#189552",
              fontSize: "27px",
            }}
          >
            ✦
          </div>

          <div style={{ flex: 1 }}>

            <span
              style={{
                display: "block",
                color: "#8a9c93",
                fontSize: "10px",
                fontWeight: "850",
                letterSpacing: "1.4px",
              }}
            >
              CURRENT BALANCE
            </span>

            <div
              style={{
                marginTop: "7px",
                color: "#153f2d",
                fontSize: "42px",
                fontWeight: "850",
              }}
            >
              {rewardPoints}
              <span
                style={{
                  marginLeft: "5px",
                  color: "#729086",
                  fontSize: "14px",
                }}
              >
                pts
              </span>
            </div>

            <p
              style={{
                margin: "7px 0 0",
                color: "#879990",
                fontSize: "12px",
              }}
            >
              Available reward points
            </p>
          </div>

          <div
            style={{
              alignSelf: "flex-start",
              padding: "7px 12px",
              borderRadius: "999px",
              background:
                rewardTier === "Gold"
                  ? "#fff1c8"
                  : rewardTier === "Silver"
                  ? "#edf1f3"
                  : "#f5e7d5",
              color:
                rewardTier === "Gold"
                  ? "#b07b0e"
                  : rewardTier === "Silver"
                  ? "#687780"
                  : "#9b682d",
              fontSize: "10px",
              fontWeight: "850",
            }}
          >
            ● {rewardTier}
          </div>
        </div>


        {/* CO2 */}

        <div
          style={{
            minHeight: "180px",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            gap: "18px",
            padding: "28px",
            borderRadius: "24px",
            border:
              "1px solid #dcece4",
            background:
              "linear-gradient(145deg,#f8fdf9,#eaf8ef)",
            boxShadow:
              "0 14px 40px rgba(19,81,52,0.07)",
          }}
        >

          <div
            style={{
              width: "58px",
              height: "58px",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "18px",
              background: "#d9f5e4",
              fontSize: "25px",
            }}
          >
            🌿
          </div>

          <div style={{ zIndex: 2 }}>

            <span
              style={{
                color: "#8a9c93",
                fontSize: "10px",
                fontWeight: "850",
                letterSpacing: "1.4px",
              }}
            >
              ENVIRONMENTAL IMPACT
            </span>

            <div
              style={{
                marginTop: "7px",
                color: "#18864e",
                fontSize: "35px",
                fontWeight: "850",
              }}
            >
              {co2Diverted}
              <span
                style={{
                  marginLeft: "5px",
                  color: "#729086",
                  fontSize: "14px",
                }}
              >
                kg
              </span>
            </div>

            <p
              style={{
                margin: "7px 0 0",
                color: "#879990",
                fontSize: "12px",
              }}
            >
              CO₂ diverted through your recycling
              activity
            </p>
          </div>

          <div
            style={{
              position: "absolute",
              right: "15px",
              bottom: "-20px",
              color:
                "rgba(41,164,91,0.08)",
              fontSize: "120px",
            }}
          >
            ♻
          </div>
        </div>
      </div>


      {/* =====================================================
          REWARD TIER
      ===================================================== */}

      <div
        style={{
          marginBottom: "28px",
          padding: "30px",
          border:
            "1px solid #dcece4",
          borderRadius: "25px",
          background: "#fff",
          boxShadow:
            "0 10px 32px rgba(19,81,52,0.05)",
        }}
      >

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "28px",
          }}
        >
          <div>

            <span
              style={{
                color: "#29a764",
                fontSize: "10px",
                fontWeight: "850",
                letterSpacing: "1.6px",
              }}
            >
              YOUR PROGRESS
            </span>

            <h2
              style={{
                margin: "7px 0 0",
                color: "#1b432f",
                fontSize: "24px",
              }}
            >
              Reward Membership
            </h2>

            <p
              style={{
                margin: "7px 0 0",
                color: "#82958c",
                fontSize: "12px",
              }}
            >
              Your recycling activity determines your
              reward tier.
            </p>
          </div>

          <div
            style={{
              padding: "9px 16px",
              borderRadius: "999px",
              background:
                rewardTier === "Gold"
                  ? "#fff0c5"
                  : rewardTier === "Silver"
                  ? "#edf1f3"
                  : "#f5e7d5",
              color:
                rewardTier === "Gold"
                  ? "#a97508"
                  : rewardTier === "Silver"
                  ? "#687780"
                  : "#99662c",
              fontSize: "12px",
              fontWeight: "850",
            }}
          >
            {rewardTier}
          </div>
        </div>


        <div style={{ position: "relative" }}>

          {/* Progress line */}

          <div
            style={{
              position: "absolute",
              top: "25px",
              left: "12%",
              right: "12%",
              height: "5px",
              borderRadius: "999px",
              background: "#e6eee9",
            }}
          >
            <div
              style={{
                height: "100%",
                width:
                  rewardTier === "Gold"
                    ? "100%"
                    : rewardTier === "Silver"
                    ? "50%"
                    : "0%",
                borderRadius: "999px",
                background:
                  "linear-gradient(90deg,#cd9852,#a8adb1,#e7b94f)",
              }}
            />
          </div>


          <div
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns:
                "repeat(3,1fr)",
            }}
          >

            {[
              {
                name: "Bronze",
                points: "0+ pts",
                number: "1",
                color: "#d9a15d",
                active: true,
              },
              {
                name: "Silver",
                points: "101+ pts",
                number: "2",
                color: "#aab3b8",
                active:
                  rewardTier === "Silver" ||
                  rewardTier === "Gold",
              },
              {
                name: "Gold",
                points: "501+ pts",
                number: "3",
                color: "#e7b73d",
                active:
                  rewardTier === "Gold",
              },
            ].map((tier) => (
              <div
                key={tier.name}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    border: "5px solid #fff",
                    background: tier.color,
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "850",
                    boxShadow:
                      "0 5px 16px rgba(24,75,48,0.08)",
                  }}
                >
                  {tier.number}
                </div>

                <strong
                  style={{
                    marginTop: "10px",
                    color: tier.active
                      ? "#248b54"
                      : "#758980",
                    fontSize: "12px",
                  }}
                >
                  {tier.name}
                </strong>

                <span
                  style={{
                    marginTop: "3px",
                    color: "#a0afa8",
                    fontSize: "10px",
                  }}
                >
                  {tier.points}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* =====================================================
          OFFERS
      ===================================================== */}

      <div
        style={{
          marginBottom: "28px",
          padding: "30px",
          border:
            "1px solid #dcece4",
          borderRadius: "25px",
          background: "#fff",
          boxShadow:
            "0 10px 32px rgba(19,81,52,0.05)",
        }}
      >

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "28px",
          }}
        >

          <div>

            <span
              style={{
                color: "#29a764",
                fontSize: "10px",
                fontWeight: "850",
                letterSpacing: "1.6px",
              }}
            >
              REDEEM YOUR POINTS
            </span>

            <h2
              style={{
                margin: "7px 0 0",
                color: "#1b432f",
                fontSize: "24px",
              }}
            >
              Available Rewards
            </h2>

            <p
              style={{
                margin: "7px 0 0",
                color: "#82958c",
                fontSize: "12px",
              }}
            >
              Choose a reward and use your earned
              points.
            </p>

          </div>

          <div
            style={{
              padding: "9px 13px",
              borderRadius: "999px",
              background: "#eaf8ef",
              color: "#278653",
              fontSize: "11px",
              fontWeight: "800",
            }}
          >
            ✦ {rewardPoints} Points Available
          </div>

        </div>


        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3,1fr)",
            gap: "20px",
          }}
        >

          {offers.map((offer) => {

            const canRedeem =
              rewardPoints >= offer.points;

            const isRedeemed =
              redeemedOffers.includes(
                offer.name
              );

            return (
              <div
                key={offer.name}
                style={{
                  minHeight: "300px",
                  display: "flex",
                  flexDirection: "column",
                  padding: "23px",
                  borderRadius: "21px",
                  border: isRedeemed
                    ? "1px solid #a9dfbe"
                    : "1px solid #dcece4",
                  background:
                    isRedeemed
                      ? "#f1fbf5"
                      : canRedeem
                      ? "#fff"
                      : "#fafcfb",
                  opacity:
                    !canRedeem && !isRedeemed
                      ? 0.72
                      : 1,
                  boxShadow:
                    canRedeem
                      ? "0 8px 25px rgba(20,98,58,0.05)"
                      : "none",
                }}
              >

                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                  }}
                >

                  <div
                    style={{
                      width: "55px",
                      height: "55px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "17px",
                      background: offer.color,
                      fontSize: "25px",
                    }}
                  >
                    {offer.icon}
                  </div>

                  {isRedeemed && (
                    <span
                      style={{
                        padding: "6px 10px",
                        borderRadius: "999px",
                        background: "#e0f7e8",
                        color: "#168b4e",
                        fontSize: "9px",
                        fontWeight: "850",
                      }}
                    >
                      ✓ Redeemed
                    </span>
                  )}

                </div>


                <div style={{ flex: 1, marginTop: "21px" }}>

                  <h3
                    style={{
                      margin: 0,
                      color: "#244936",
                      fontSize: "17px",
                    }}
                  >
                    {offer.name}
                  </h3>

                  <p
                    style={{
                      margin: "8px 0 0",
                      color: "#84968d",
                      fontSize: "12px",
                      lineHeight: "1.6",
                    }}
                  >
                    {offer.description}
                  </p>

                </div>


                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    paddingTop: "17px",
                    borderTop:
                      "1px solid #edf2ef",
                  }}
                >

                  <div>

                    <span
                      style={{
                        display: "block",
                        color: "#96a59e",
                        fontSize: "9px",
                        fontWeight: "700",
                      }}
                    >
                      REQUIRED
                    </span>

                    <strong
                      style={{
                        display: "block",
                        marginTop: "3px",
                        color: "#27754d",
                        fontSize: "20px",
                      }}
                    >
                      {offer.points}
                      <small
                        style={{
                          color: "#81968b",
                          fontSize: "10px",
                        }}
                      >
                        {" "}pts
                      </small>
                    </strong>

                  </div>


                  <button
                    onClick={() =>
                      handleRedeemClick(
                        offer
                      )
                    }
                    disabled={
                      !canRedeem ||
                      isRedeemed
                    }
                    style={{
                      minHeight: "40px",
                      padding: "9px 13px",
                      border: "none",
                      borderRadius: "11px",
                      background:
                        isRedeemed
                          ? "#e2f7e9"
                          : canRedeem
                          ? "linear-gradient(135deg,#239a59,#31b86e)"
                          : "#dfe8e2",
                      color:
                        isRedeemed
                          ? "#208a51"
                          : canRedeem
                          ? "#fff"
                          : "#8a9991",
                      fontSize: "11px",
                      fontWeight: "800",
                      cursor:
                        canRedeem &&
                        !isRedeemed
                          ? "pointer"
                          : "not-allowed",
                    }}
                  >
                    {isRedeemed
                      ? "Redeemed"
                      : canRedeem
                      ? "Redeem Now →"
                      : "Not Enough Points"}
                  </button>

                </div>


                {!canRedeem &&
                  !isRedeemed && (
                    <div
                      style={{
                        marginTop: "12px",
                        paddingTop: "11px",
                        borderTop:
                          "1px dashed #e3ebe6",
                        color: "#9a8172",
                        fontSize: "10px",
                        fontWeight: "700",
                      }}
                    >
                      🔒 Need{" "}
                      {offer.points -
                        rewardPoints}{" "}
                      more points
                    </div>
                  )}

              </div>
            );
          })}

        </div>
      </div>


      {/* =====================================================
          BOTTOM MESSAGE
      ===================================================== */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "17px",
          padding: "23px 27px",
          border:
            "1px solid #cfe9d9",
          borderRadius: "20px",
          background:
            "linear-gradient(100deg,#eaf9ef,#f6fcf8)",
        }}
      >

        <div
          style={{
            width: "48px",
            height: "48px",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "15px",
            background: "#d8f4e3",
            fontSize: "21px",
          }}
        >
          🌱
        </div>

        <div>

          <h3
            style={{
              margin: 0,
              color: "#24513a",
              fontSize: "14px",
            }}
          >
            Every point represents an eco-friendly
            action.
          </h3>

          <p
            style={{
              margin: "5px 0 0",
              color: "#789087",
              fontSize: "11px",
            }}
          >
            Keep contributing to a cleaner environment
            and unlock more rewards as your impact grows.
          </p>

        </div>

      </div>


      {/* =====================================================
          CONFIRMATION MODAL
      ===================================================== */}

      {selectedOffer && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            background:
              "rgba(5,35,24,0.58)",
            backdropFilter: "blur(7px)",
          }}
        >

          <div
            style={{
              position: "relative",
              width: "min(460px,100%)",
              padding: "32px",
              borderRadius: "25px",
              background: "#fff",
              boxShadow:
                "0 25px 70px rgba(0,0,0,0.22)",
              textAlign: "center",
            }}
          >

            <button
              onClick={() =>
                setSelectedOffer(null)
              }
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                width: "32px",
                height: "32px",
                border: "none",
                borderRadius: "50%",
                background: "#f1f6f3",
                color: "#6f8178",
                fontSize: "20px",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            <div
              style={{
                width: "66px",
                height: "66px",
                margin: "0 auto 15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "20px",
                background: "#e2f8ea",
                fontSize: "30px",
              }}
            >
              {selectedOffer.icon}
            </div>

            <span
              style={{
                color: "#2aa361",
                fontSize: "10px",
                fontWeight: "850",
                letterSpacing: "1.4px",
              }}
            >
              CONFIRM REDEMPTION
            </span>

            <h2
              style={{
                margin: "8px 0 0",
                color: "#1e4633",
              }}
            >
              {selectedOffer.name}
            </h2>

            <p
              style={{
                color: "#81938a",
                fontSize: "12px",
              }}
            >
              Are you sure you want to redeem this reward?
            </p>


            <div
              style={{
                marginTop: "20px",
                overflow: "hidden",
                border:
                  "1px solid #e0ebe5",
                borderRadius: "15px",
                textAlign: "left",
              }}
            >

              {[
                [
                  "Required points",
                  `${selectedOffer.points} pts`,
                ],
                [
                  "Current points",
                  `${rewardPoints} pts`,
                ],
                [
                  "Remaining after redemption",
                  `${rewardPoints -
                    selectedOffer.points} pts`,
                ],
              ].map(([label, value], index) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "13px 15px",
                    borderBottom:
                      index !== 2
                        ? "1px solid #edf2ef"
                        : "none",
                    background:
                      index === 2
                        ? "#f1faf4"
                        : "#fff",
                  }}
                >
                  <span
                    style={{
                      color: "#7d9087",
                      fontSize: "11px",
                    }}
                  >
                    {label}
                  </span>

                  <strong
                    style={{
                      color:
                        index === 2
                          ? "#1c9555"
                          : "#315d47",
                      fontSize: "12px",
                    }}
                  >
                    {value}
                  </strong>
                </div>
              ))}

            </div>


            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "20px",
              }}
            >

              <button
                onClick={() =>
                  setSelectedOffer(null)
                }
                style={{
                  flex: 1,
                  minHeight: "44px",
                  border:
                    "1px solid #d7e3dc",
                  borderRadius: "12px",
                  background: "#fff",
                  color: "#657970",
                  fontWeight: "800",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmRedeem}
                style={{
                  flex: 1,
                  minHeight: "44px",
                  border: "none",
                  borderRadius: "12px",
                  background:
                    "linear-gradient(135deg,#209555,#31b96e)",
                  color: "#fff",
                  fontWeight: "800",
                  cursor: "pointer",
                }}
              >
                Confirm Redeem
              </button>

            </div>

          </div>
        </div>
      )}


      {/* =====================================================
          SUCCESS MESSAGE
      ===================================================== */}

      {showSuccess && (
        <div
          style={{
            position: "fixed",
            top: "25px",
            right: "25px",
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            gap: "13px",
            width: "min(390px,calc(100% - 30px))",
            padding: "16px 19px",
            border:
              "1px solid #bde4cb",
            borderRadius: "16px",
            background: "#fff",
            boxShadow:
              "0 15px 40px rgba(15,82,49,0.16)",
          }}
        >

          <div
            style={{
              width: "40px",
              height: "40px",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "13px",
              background: "#dcf7e6",
              color: "#199654",
              fontSize: "19px",
              fontWeight: "900",
            }}
          >
            ✓
          </div>

          <div>

            <strong
              style={{
                display: "block",
                color: "#24513a",
                fontSize: "13px",
              }}
            >
              Redemption Successful
            </strong>

            <p
              style={{
                margin: "3px 0 0",
                color: "#81948b",
                fontSize: "11px",
              }}
            >
              {successMessage}
            </p>

          </div>

        </div>
      )}

    </div>
  );
};

export default RewardsPage;