import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import recyclexLogo from "../../assets/recyclex-logo.png";

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  const isActive = (path) => location.pathname === path;

  // ---------------------------------------
  // Small professional SVG icons
  // ---------------------------------------

  const HomeIcon = ({ active }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "#15803d" : "#64748b"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );

  const RecycleIcon = ({ active }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "#15803d" : "#64748b"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 6h8l-2-3" />
      <path d="M17 6l2 3-2 3" />
      <path d="M19 9h-5" />
      <path d="M17 18H9l2 3" />
      <path d="M7 18l-2-3 2-3" />
      <path d="M5 15h5" />
      <path d="M7 6L4 11" />
      <path d="M17 18l3-5" />
    </svg>
  );

  const FacilityIcon = ({ active }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "#15803d" : "#64748b"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 21h18" />
      <path d="M5 21V8l7-4v17" />
      <path d="M12 21V10l7-3v14" />
      <path d="M8 10h1" />
      <path d="M8 14h1" />
      <path d="M15 12h1" />
      <path d="M15 16h1" />
    </svg>
  );

  const ProcessingIcon = ({ active }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "#15803d" : "#64748b"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v3" />
      <path d="M12 18v3" />
      <path d="M3 12h3" />
      <path d="M18 12h3" />
      <path d="M5.6 5.6l2.1 2.1" />
      <path d="M16.3 16.3l2.1 2.1" />
      <path d="M18.4 5.6l-2.1 2.1" />
      <path d="M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );

  const RewardIcon = ({ active }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "#15803d" : "#64748b"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="5" />
      <path d="M8.5 12.5L7 21l5-2.5 5 2.5-1.5-8.5" />
    </svg>
  );

  const LogoutIcon = () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
      <path d="M21 19V5a2 2 0 0 0-2-2h-6" />
    </svg>
  );

  const ChevronIcon = () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );

  // ---------------------------------------
  // Navigation item
  // ---------------------------------------

  const NavItem = ({ to, icon, children }) => {
    const active = isActive(to);

    return (
      <Link
        to={to}
        style={{
          ...navItemStyle,
          ...(active ? activeNavItemStyle : {}),
        }}
        onMouseEnter={(e) => {
          if (!active) {
            e.currentTarget.style.background = "#f0fdf4";
            e.currentTarget.style.color = "#15803d";
          }
        }}
        onMouseLeave={(e) => {
          if (!active) {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#475569";
          }
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "20px",
            height: "20px",
          }}
        >
          {icon(active)}
        </span>

        <span>{children}</span>
      </Link>
    );
  };

  return (
    <>
      <nav
        role="navigation"
        style={{
          width: "100%",
          height: "76px",
          background:
            "linear-gradient(180deg, #ffffff 0%, #fbfffc 100%)",
          borderBottom: "1px solid #e5eee8",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 38px",
          boxSizing: "border-box",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          boxShadow:
            "0 4px 20px rgba(22, 101, 52, 0.07)",
          gap: "24px",
        }}
      >

        {/* =====================================
            LOGO
        ====================================== */}

        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            minWidth: "245px",
            height: "100%",
          }}
        >
          <img
            src={recyclexLogo}
            alt="RecycleX - Smart Waste Management"
            style={{
              width: "235px",
              maxWidth: "100%",
              height: "auto",
              display: "block",
              objectFit: "contain",
            }}
          />
        </Link>

        {/* =====================================
            NAVIGATION
        ====================================== */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            flex: 1,
            height: "100%",
          }}
        >

          {/* Dashboard */}
          <NavItem
            to="/"
            icon={(active) => (
              <HomeIcon active={active} />
            )}
          >
            Dashboard
          </NavItem>

          {/* Collections */}
          {user?.role !== "RECYCLING_COORDINATOR" && (
            <NavItem
              to="/collections"
              icon={(active) => (
                <RecycleIcon active={active} />
              )}
            >
              Collections
            </NavItem>
          )}

          {/* Rewards */}
          {user?.role === "CONTRIBUTOR" && (
            <NavItem
              to="/rewards"
              icon={(active) => (
                <RewardIcon active={active} />
              )}
            >
              Rewards
            </NavItem>
          )}

          {/* Facility Manager */}
          {user?.role === "FACILITY_MANAGER" && (
            <>
              <NavItem
                to="/facilities"
                icon={(active) => (
                  <FacilityIcon active={active} />
                )}
              >
                Facilities
              </NavItem>

              <NavItem
                to="/processing"
                icon={(active) => (
                  <ProcessingIcon active={active} />
                )}
              >
                Processing
              </NavItem>
            </>
          )}
        </div>

        {/* =====================================
            USER SECTION
        ====================================== */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            minWidth: "245px",
            justifyContent: "flex-end",
          }}
        >

          {user && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "11px",
                padding: "7px 13px 7px 8px",
                borderRadius: "15px",
                background:
                  "linear-gradient(135deg, #f0fdf4, #f7fff9)",
                border: "1px solid #d5f1df",
                boxShadow:
                  "0 3px 12px rgba(22, 163, 74, 0.06)",
                minWidth: "155px",
              }}
            >

              {/* Avatar */}
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  minWidth: "40px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #166534, #15803d)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                  fontWeight: "800",
                  boxShadow:
                    "0 4px 10px rgba(22, 101, 52, 0.20)",
                  border: "2px solid #dcfce7",
                }}
              >
                {user.username
                  ? user.username
                      .charAt(0)
                      .toUpperCase()
                  : "U"}
              </div>

              {/* User information */}
              <div
                style={{
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: "800",
                    color: "#17231b",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    lineHeight: "1.2",
                  }}
                >
                  {user.username}
                </div>

                <div
                  style={{
                    fontSize: "9px",
                    color: "#16a34a",
                    fontWeight: "800",
                    marginTop: "4px",
                    letterSpacing: "0.3px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {user.role}
                </div>
              </div>

              <span
                style={{
                  color: "#94a3b8",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <ChevronIcon />
              </span>
            </div>
          )}

          {/* =====================================
              LOGOUT
          ====================================== */}

          <button
            type="button"
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              height: "44px",
              padding: "0 18px",
              borderRadius: "12px",
              border: "1px solid #fecaca",
              background: "#ffffff",
              color: "#dc2626",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "800",
              transition:
                "all 0.2s ease",
              boxShadow:
                "0 2px 8px rgba(220, 38, 38, 0.03)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                "#fef2f2";
              e.currentTarget.style.borderColor =
                "#fca5a5";
              e.currentTarget.style.transform =
                "translateY(-1px)";
              e.currentTarget.style.boxShadow =
                "0 5px 14px rgba(220, 38, 38, 0.10)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background =
                "#ffffff";
              e.currentTarget.style.borderColor =
                "#fecaca";
              e.currentTarget.style.transform =
                "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 2px 8px rgba(220, 38, 38, 0.03)";
            }}
          >
            <LogoutIcon />
            <span>Logout</span>
          </button>

        </div>
      </nav>

      {/* =====================================
          RESPONSIVE NAVBAR
      ====================================== */}

      <style>
        {`
          @media (max-width: 1200px) {
            nav[role="navigation"] {
              padding: 0 24px !important;
              gap: 12px !important;
            }

            nav[role="navigation"] > a:first-child {
              min-width: 210px !important;
            }

            nav[role="navigation"] > a:first-child img {
              width: 205px !important;
            }

            nav[role="navigation"] > div:last-child {
              min-width: 210px !important;
            }
          }

          @media (max-width: 1000px) {
            nav[role="navigation"] {
              height: auto !important;
              min-height: 76px !important;
              flex-wrap: wrap !important;
              padding: 12px 20px !important;
            }

            nav[role="navigation"] > a:first-child {
              min-width: auto !important;
            }

            nav[role="navigation"] > div:nth-child(2) {
              order: 3;
              width: 100%;
              height: 48px !important;
              flex: none !important;
              overflow-x: auto;
              justify-content: flex-start !important;
              padding-bottom: 2px;
            }

            nav[role="navigation"] > div:last-child {
              min-width: auto !important;
            }
          }

          @media (max-width: 650px) {
            nav[role="navigation"] {
              padding: 10px 14px !important;
            }

            nav[role="navigation"] > a:first-child img {
              width: 170px !important;
            }

            nav[role="navigation"] > div:last-child {
              gap: 7px !important;
            }

            nav[role="navigation"] > div:last-child > div {
              min-width: auto !important;
              padding-right: 8px !important;
            }

            nav[role="navigation"] > div:last-child > div > div:last-child,
            nav[role="navigation"] > div:last-child > div > span {
              display: none !important;
            }

            nav[role="navigation"] > div:last-child button {
              padding: 0 12px !important;
            }
          }
        `}
      </style>
    </>
  );
};

/* =========================================
   NAVIGATION STYLES
========================================= */

const navItemStyle = {
  textDecoration: "none",
  color: "#475569",
  fontSize: "14px",
  fontWeight: "700",
  padding: "11px 15px",
  borderRadius: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  transition: "all 0.2s ease",
  whiteSpace: "nowrap",
};

const activeNavItemStyle = {
  background:
    "linear-gradient(135deg, #dcfce7, #d1fae5)",
  color: "#15803d",
  boxShadow:
    "0 3px 10px rgba(22, 163, 74, 0.10)",
};

export default Navbar;