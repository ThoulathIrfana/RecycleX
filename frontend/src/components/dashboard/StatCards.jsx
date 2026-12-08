import React, {
  useEffect,
  useState,
  useCallback,
} from "react";

import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../../services/api";

import ecoDashboardBg from "../../assets/eco-dashboard-bg.png";
import recyclexBg from "../../assets/recyclex-bg.png";

import "./StatCards.css";


/* =========================================================
   MAIN DASHBOARD
========================================================= */

const StatCards = () => {
  const navigate = useNavigate();

  const { user } = useSelector(
    (state) => state.auth
  );

  const { items = [] } = useSelector(
    (state) => state.collections
  );

  const [adminStats, setAdminStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);


  /* =========================================================
     FETCH ADMIN STATISTICS
  ========================================================= */

  const fetchStats = useCallback(async () => {
    if (
      user?.role !== "FACILITY_MANAGER" &&
      user?.role !== "RECYCLING_COORDINATOR"
    ) {
      return;
    }

    try {
      setLoading(true);

      const response = await api.get("/admin/stats");

      setAdminStats(response.data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error(
        "Failed to fetch dashboard statistics:",
        error
      );
    } finally {
      setLoading(false);
    }
  }, [user]);


  /* =========================================================
     AUTO REFRESH
  ========================================================= */

  useEffect(() => {
    if (
      user?.role !== "FACILITY_MANAGER" &&
      user?.role !== "RECYCLING_COORDINATOR"
    ) {
      return;
    }

    fetchStats();

    const interval = setInterval(() => {
      fetchStats();
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [user, fetchStats]);


  /* =========================================================
     NO USER
  ========================================================= */

  if (!user) {
    return null;
  }


  /* =========================================================
     CONTRIBUTOR DASHBOARD
  ========================================================= */

  if (user.role === "CONTRIBUTOR") {
    const rewardPoints =
      Number(user.rewardPoints || 0);

    const pendingWaste =
      Number(user.pendingWasteKg || 0);

    const totalContributed =
      Number(user.totalContributedKg || 0);

    return (
      <div
        className="dashboard-page contributor-dashboard"
        style={{
          "--recyclex-bg": `url(${recyclexBg})`,
        }}
      >

        <DashboardHero
          subtitle="Track your recycling contributions, collections and rewards."
        />


        <div className="dashboard-content">

          {/* =================================================
              CONTRIBUTOR STATISTICS
          ================================================= */}

          <div className="premium-stats contributor-stats">

            <DashboardStat
              icon="🎁"
              label="Reward Points"
              value={rewardPoints}
              description="Available reward points"
              type="gold"
              onClick={() =>
                navigate("/rewards")
              }
            />

            <DashboardStat
              icon="⏳"
              label="Pending Waste"
              value={`${pendingWaste} kg`}
              description="Awaiting collection"
              type="orange"
              onClick={() =>
                navigate("/collections")
              }
            />

            <DashboardStat
              icon="♻"
              label="Total Contributed"
              value={`${totalContributed} kg`}
              description="Your recycling contribution"
              type="green"
              onClick={() =>
                navigate("/collections")
              }
            />

          </div>


          {/* =================================================
              RECYCLING JOURNEY
          ================================================= */}

          <section className="dashboard-panel journey-panel">

            <SectionTitle
              eyebrow="YOUR PROGRESS"
              title="Your Recycling Journey"
              subtitle="Every contribution moves waste one step closer to a greener future."
            />

            <div className="journey-track">

              <JourneyStep
                icon="📦"
                title="Pickup"
                active={true}
              />

              <div className="journey-line active-line"></div>

              <JourneyStep
                icon="🚛"
                title="Collection"
                active={pendingWaste === 0}
              />

              <div className="journey-line"></div>

              <JourneyStep
                icon="⚙"
                title="Processing"
                active={totalContributed > 0}
              />

              <div className="journey-line"></div>

              <JourneyStep
                icon="♻"
                title="Recycled"
                active={totalContributed > 0}
              />

            </div>


            <div className="journey-message">

              <span>♻</span>

              <div>
                <strong>
                  Keep making an impact
                </strong>

                <small>
                  Your contribution helps reduce waste and protect natural resources.
                </small>
              </div>

            </div>

          </section>


          {/* =================================================
              ENVIRONMENTAL IMPACT
          ================================================= */}

          <section className="dashboard-panel">

            <SectionTitle
              eyebrow="YOUR CONTRIBUTION"
              title="Your Environmental Impact"
              subtitle="Small actions create measurable environmental change."
            />

            <div className="impact-grid">

              <ImpactCard
                icon="🌱"
                title="Environmental Units"
                value={(totalContributed * 2.5).toFixed(1)}
                text="positive impact units"
              />

              <ImpactCard
                icon="🌾"
                title="Landfill Saved"
                value={(totalContributed * 0.02).toFixed(2)}
                text="estimated acres"
              />

              <ImpactCard
                icon="⚡"
                title="Energy Recovered"
                value={(totalContributed * 15).toFixed(1)}
                text="recovered energy units"
              />

            </div>

          </section>


          <QuickActions
            navigate={navigate}
            role={user.role}
          />

        </div>

      </div>
    );
  }


  /* =========================================================
     COLLECTION AGENT DASHBOARD
  ========================================================= */

  if (user.role === "COLLECTION_AGENT") {

    const assignedTasks =
      items.filter(
        (item) =>
          item.status !== "APPROVED" &&
          item.status !== "CANCELLED"
      ).length;

    const collectedBalance =
      Number(user.collectedWasteBalance || 0);

    return (
      <div
        className="dashboard-page agent-dashboard"
        style={{
          "--recyclex-bg": `url(${recyclexBg})`,
        }}
      >

        <DashboardHero
          subtitle="Manage collection tasks and keep the recycling journey moving."
        />


        <div className="dashboard-content">

          {/* =================================================
              AGENT STATISTICS
          ================================================= */}

          <div className="premium-stats agent-stats">

            <DashboardStat
              icon="🚛"
              label="Collected Balance"
              value={`${collectedBalance} kg`}
              description="Waste collected"
              type="green"
              onClick={() =>
                navigate("/collections")
              }
            />

            <DashboardStat
              icon="📋"
              label="Assigned Tasks"
              value={assignedTasks}
              description="Active collection tasks"
              type="blue"
              onClick={() =>
                navigate("/collections")
              }
            />

            <DashboardStat
              icon="♻"
              label="Collection Status"
              value="Active"
              description="Collection operations"
              type="mint"
              onClick={() =>
                navigate("/collections")
              }
            />

          </div>


          {/* =================================================
              COLLECTION OPERATIONS
          ================================================= */}

          <section className="dashboard-panel agent-focus">

            <SectionTitle
              eyebrow="COLLECTION OPERATIONS"
              title="Keep Waste Moving"
              subtitle="Manage your assigned requests and update collection progress."
            />

            <div className="agent-operation-card">

              <div className="operation-visual">
                <span>🚛</span>
              </div>

              <div className="operation-content">

                <span className="operation-label">
                  ACTIVE COLLECTION TASKS
                </span>

                <strong>
                  {assignedTasks}
                </strong>

                <p>
                  Collection requests currently assigned to you.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/collections")
                  }
                >
                  Manage Collections →
                </button>

              </div>

            </div>

          </section>


          {/* =================================================
              COLLECTION WORKFLOW
          ================================================= */}

          <section className="dashboard-panel">

            <SectionTitle
              eyebrow="WORKFLOW"
              title="Collection Progress"
              subtitle="Follow every request from assignment to recycling."
            />

            <div className="workflow-grid">

              <WorkflowStep
                number="01"
                icon="📋"
                title="Assigned"
                text="Review collection requests."
              />

              <WorkflowStep
                number="02"
                icon="🚛"
                title="Collect"
                text="Collect waste from the location."
              />

              <WorkflowStep
                number="03"
                icon="🔍"
                title="Inspection"
                text="Send collected waste for inspection."
              />

              <WorkflowStep
                number="04"
                icon="♻"
                title="Recycle"
                text="Waste continues to processing."
              />

            </div>

          </section>


          <QuickActions
            navigate={navigate}
            role={user.role}
          />

        </div>

      </div>
    );
  }


  /* =========================================================
     FACILITY MANAGER / RECYCLING COORDINATOR
  ========================================================= */

  if (
    user.role === "FACILITY_MANAGER" ||
    user.role === "RECYCLING_COORDINATOR"
  ) {

    const totalCollected =
      Number(
        adminStats?.totalWasteCollected
      ) || 0;

    const totalRecycled =
      Number(
        adminStats?.totalWasteRecycled
      ) || 0;

    const rewards =
      Number(
        adminStats?.totalRewardsOffered
      ) || 0;

    const activeRequests =
      Number(
        adminStats?.activeRequestsCount
      ) || 0;

    return (
      <div
        className="dashboard-page management-dashboard"
        style={{
          "--recyclex-bg": `url(${recyclexBg})`,
        }}
      >

        <DashboardHero
          subtitle={
            user.role === "RECYCLING_COORDINATOR"
              ? "Monitor recycling operations and system performance."
              : "Monitor facility operations and recycling activity."
          }
        />


        <div className="dashboard-content">

          {/* =================================================
              MANAGEMENT TOOLBAR
          ================================================= */}

          <div className="dashboard-toolbar">

            <div className="system-status">

              <span className="status-dot"></span>

              <div>

                <strong>
                  System monitoring active
                </strong>

                {lastUpdated && (
                  <small>
                    Updated{" "}
                    {lastUpdated.toLocaleTimeString()}
                  </small>
                )}

              </div>

            </div>


            <button
              className="refresh-button"
              onClick={fetchStats}
              disabled={loading}
              type="button"
            >

              <span
                className={
                  loading
                    ? "refresh-spin"
                    : ""
                }
              >
                ↻
              </span>

              {loading
                ? "Refreshing..."
                : "Refresh Data"}

            </button>

          </div>


          {/* =================================================
              LOADING
          ================================================= */}

          {loading && !adminStats ? (

            <div className="dashboard-loading">

              <div className="loading-spinner"></div>

              <h3>
                Preparing your dashboard
              </h3>

              <p>
                Loading the latest recycling statistics...
              </p>

            </div>

          ) : (

            <>

              {/* =================================================
                  MANAGEMENT STATISTICS
              ================================================= */}

              <div className="premium-stats manager-stats">

                <DashboardStat
                  icon="♻"
                  label="Total Collected"
                  value={`${totalCollected} kg`}
                  description="Waste collected"
                  type="green"
                  onClick={() =>
                    navigate("/collections")
                  }
                />

                <DashboardStat
                  icon="🌱"
                  label="Total Recycled"
                  value={`${totalRecycled} kg`}
                  description="Waste successfully recycled"
                  type="mint"
                  onClick={() =>
                    navigate("/processing")
                  }
                />

                <DashboardStat
                  icon="🎁"
                  label="Rewards Offered"
                  value={rewards}
                  description="Rewards generated"
                  type="gold"
                  onClick={() =>
                    navigate("/rewards")
                  }
                />

                <DashboardStat
                  icon="📦"
                  label="Active Requests"
                  value={activeRequests}
                  description="Requests requiring action"
                  type="purple"
                  onClick={() =>
                    navigate("/collections")
                  }
                />

              </div>


              {/* =================================================
                  OVERVIEW
              ================================================= */}

              <section className="overview-strip">

                <div className="overview-item">

                  <span className="overview-icon">
                    ♻
                  </span>

                  <div>

                    <small>
                      Recycling Rate
                    </small>

                    <strong>
                      {totalCollected > 0
                        ? (
                            (totalRecycled /
                              totalCollected) *
                            100
                          ).toFixed(1)
                        : "0.0"}
                      %
                    </strong>

                  </div>

                </div>


                <div className="overview-divider"></div>


                <div className="overview-item">

                  <span className="overview-icon">
                    🌱
                  </span>

                  <div>

                    <small>
                      Waste Recovered
                    </small>

                    <strong>
                      {totalRecycled.toFixed(1)} kg
                    </strong>

                  </div>

                </div>


                <div className="overview-divider"></div>


                <div className="overview-item">

                  <span className="overview-icon">
                    📊
                  </span>

                  <div>

                    <small>
                      Active Requests
                    </small>

                    <strong>
                      {activeRequests}
                    </strong>

                  </div>

                </div>

              </section>


              {/* =================================================
                  FACILITY LOAD
              ================================================= */}

              <section className="dashboard-panel">

                <SectionTitle
                  eyebrow="OPERATIONS"
                  title="Facility Load Distribution"
                  subtitle="Monitor current recycling facility capacity."
                  action="View Facilities →"
                  onAction={() =>
                    navigate("/facilities")
                  }
                />


                {adminStats?.facilityUtilization &&
                adminStats.facilityUtilization.length > 0 ? (

                  <div className="facility-grid">

                    {adminStats.facilityUtilization.map(
                      (facility, index) => {

                        const load =
                          Math.max(
                            0,
                            Number(
                              facility.load
                            ) || 0
                          );

                        const capacity =
                          Math.max(
                            0,
                            Number(
                              facility.capacity
                            ) || 0
                          );

                        const percentage =
                          capacity > 0
                            ? Math.min(
                                100,
                                (load /
                                  capacity) *
                                  100
                              )
                            : 0;

                        let level = "healthy";

                        if (
                          percentage >= 90
                        ) {
                          level = "critical";
                        } else if (
                          percentage >= 70
                        ) {
                          level = "warning";
                        }

                        return (
                          <div
                            className={`facility-card ${level}`}
                            key={
                              facility.id ||
                              facility.name ||
                              index
                            }
                            onClick={() =>
                              navigate(
                                "/facilities"
                              )
                            }
                          >

                            <div className="facility-top">

                              <div className="facility-icon">
                                🏭
                              </div>

                              <div>

                                <h3>
                                  {facility.name}
                                </h3>

                                <p>
                                  Recycling Facility
                                </p>

                              </div>

                              <span
                                className={`capacity-status ${level}`}
                              >
                                {level === "critical"
                                  ? "Critical"
                                  : level === "warning"
                                  ? "High"
                                  : "Healthy"}
                              </span>

                            </div>


                            <div className="facility-numbers">

                              <strong>
                                {load.toFixed(1)} kg
                              </strong>

                              <span>
                                / {capacity.toFixed(1)} kg
                              </span>

                            </div>


                            <div className="progress-bar">

                              <div
                                className={`progress-fill ${level}`}
                                style={{
                                  width:
                                    `${percentage}%`,
                                }}
                              />

                            </div>


                            <div className="facility-footer">

                              <span>
                                Current utilization
                              </span>

                              <strong>
                                {percentage.toFixed(1)}%
                              </strong>

                            </div>

                          </div>
                        );
                      }
                    )}

                  </div>

                ) : (

                  <EmptyState
                    icon="🏭"
                    text="No facility data available."
                    button="View Facilities"
                    onClick={() =>
                      navigate(
                        "/facilities"
                      )
                    }
                  />

                )}

              </section>


              {/* =================================================
                  MATERIAL ANALYTICS
              ================================================= */}

              <section className="dashboard-panel">

                <SectionTitle
                  eyebrow="MATERIAL ANALYTICS"
                  title="Waste Material Composition"
                  subtitle="Distribution of materials handled across the recycling system."
                  action="View Processing →"
                  onAction={() =>
                    navigate("/processing")
                  }
                />


                {adminStats?.materialDistribution &&
                Object.keys(
                  adminStats.materialDistribution
                ).length > 0 ? (

                  <div className="material-grid">

                    {Object.entries(
                      adminStats.materialDistribution
                    ).map(
                      ([material, weight]) => {

                        const totalMaterial =
                          Object.values(
                            adminStats.materialDistribution
                          ).reduce(
                            (sum, value) =>
                              sum +
                              Number(
                                value || 0
                              ),
                            0
                          );

                        const numericWeight =
                          Number(weight || 0);

                        const percentage =
                          totalMaterial > 0
                            ? (numericWeight /
                                totalMaterial) *
                              100
                            : 0;

                        return (

                          <div
                            className="material-card-modern"
                            key={material}
                            onClick={() =>
                              navigate(
                                "/processing"
                              )
                            }
                          >

                            <div
                              className={`material-icon ${getMaterialClass(
                                material
                              )}`}
                            >
                              {getMaterialIcon(
                                material
                              )}
                            </div>


                            <div className="material-details">

                              <span>
                                {formatMaterialName(
                                  material
                                )}
                              </span>

                              <strong>
                                {numericWeight.toFixed(
                                  1
                                )} kg
                              </strong>

                              <div className="material-mini-bar">

                                <div
                                  style={{
                                    width:
                                      `${percentage}%`,
                                  }}
                                ></div>

                              </div>

                            </div>


                            <span className="material-percentage">
                              {percentage.toFixed(0)}%
                            </span>

                          </div>

                        );
                      }
                    )}

                  </div>

                ) : (

                  <EmptyState
                    icon="♻"
                    text="No material data available."
                  />

                )}

              </section>


              {/* =================================================
                  ENVIRONMENTAL IMPACT
              ================================================= */}

              <section className="dashboard-panel impact-panel">

                <SectionTitle
                  eyebrow="SUSTAINABILITY"
                  title="Global Environmental Impact"
                  subtitle="Positive environmental impact generated by RecycleX."
                />

                <div className="impact-grid">

                  <ImpactCard
                    icon="🌱"
                    title="CO₂ Emissions Prevented"
                    value={(
                      totalRecycled * 2.5
                    ).toFixed(1)}
                    text="environmental units"
                  />

                  <ImpactCard
                    icon="🌾"
                    title="Landfill Acres Saved"
                    value={(
                      totalRecycled * 0.02
                    ).toFixed(2)}
                    text="estimated acres"
                  />

                  <ImpactCard
                    icon="⚡"
                    title="Energy Units Recovered"
                    value={(
                      totalRecycled * 15
                    ).toFixed(1)}
                    text="recovered energy units"
                  />

                </div>

              </section>


              <QuickActions
                navigate={navigate}
                role={user.role}
              />

            </>

          )}

        </div>

      </div>
    );
  }


  return null;
};


/* =========================================================
   DASHBOARD HERO
   CLEAN PREMIUM VERSION
========================================================= */

const DashboardHero = ({
  subtitle,
}) => {

  const { user } = useSelector(
    (state) => state.auth
  );

  if (!user) {
    return null;
  }


  /* =========================================================
     ROLE LABEL
  ========================================================= */

  const roleLabel = formatRole(
    user.role
  );


  return (

    <section
      className="eco-hero"
      style={{
        backgroundImage:
          `url(${ecoDashboardBg})`,
      }}
    >

      {/* Background overlay */}
      <div className="eco-hero-overlay"></div>


      {/* Decorative glow */}
      <div className="eco-hero-glow"></div>


      {/* =====================================================
          HERO CONTENT
      ===================================================== */}

      <div className="eco-hero-content">


        {/* ===================================================
            SMALL BRANDING LINE
            No duplicate RecycleX logo
        =================================================== */}

        <div className="hero-topbar">

          <span className="hero-category">
            SMART RECYCLING PLATFORM
          </span>

        </div>


        {/* ===================================================
            MAIN HERO CONTENT
        =================================================== */}

        <div className="hero-main">

          <div className="hero-text">


            {/* Main heading */}

            <h1>

              Good Morning,

              <strong>
                {user.username}
              </strong>

            </h1>


            {/* Description */}

            <p className="hero-description">
              {subtitle}
            </p>


            {/* =================================================
                QUOTE
            ================================================= */}

            <div className="hero-quote">

              <span className="quote-mark">
                “
              </span>

              <span>
                Small actions. Big impact.
              </span>

            </div>


            {/* =================================================
                HERO STATUS
            ================================================= */}

            <div className="hero-bottom-row">


              {/* Role */}

              <div className="hero-role">

                <span className="role-dot"></span>

                {roleLabel}

              </div>


              {/* Sustainability message */}

              <div className="hero-sustainability">

                <span>
                  🌱
                </span>

                Making every kilogram count

              </div>

            </div>

          </div>

        </div>


        {/* =====================================================
            BOTTOM DECORATIVE LABEL
        ===================================================== */}

       

      </div>

    </section>
  );
};


/* =========================================================
   DASHBOARD STAT CARD
========================================================= */

const DashboardStat = ({
  icon,
  label,
  value,
  description,
  type,
  onClick,
}) => {

  return (

    <button
      className={`premium-stat-card ${type}`}
      onClick={onClick}
      type="button"
    >

      <div className="stat-card-glow"></div>


      <div className="premium-stat-icon">
        {icon}
      </div>


      <div className="premium-stat-content">

        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>

        <small>
          {description}
        </small>

      </div>


      <div className="stat-card-arrow">
        →
      </div>

    </button>
  );
};


/* =========================================================
   SECTION TITLE
========================================================= */

const SectionTitle = ({
  eyebrow,
  title,
  subtitle,
  action,
  onAction,
}) => {

  return (

    <div className="section-heading-modern">

      <div>

        <span className="section-eyebrow">
          {eyebrow}
        </span>

        <h2>
          {title}
        </h2>

        <p>
          {subtitle}
        </p>

      </div>


      {action && (

        <button
          className="section-action"
          onClick={onAction}
          type="button"
        >
          {action}
        </button>

      )}

    </div>
  );
};


/* =========================================================
   JOURNEY STEP
========================================================= */

const JourneyStep = ({
  icon,
  title,
  active,
}) => {

  return (

    <div
      className={`journey-step ${
        active
          ? "journey-active"
          : ""
      }`}
    >

      <div className="journey-icon">
        {icon}
      </div>

      <strong>
        {title}
      </strong>

      <span>
        {active
          ? "Active"
          : "Next"}
      </span>

    </div>
  );
};


/* =========================================================
   WORKFLOW STEP
========================================================= */

const WorkflowStep = ({
  number,
  icon,
  title,
  text,
}) => {

  return (

    <div className="workflow-step">

      <div className="workflow-number">
        {number}
      </div>

      <div className="workflow-icon">
        {icon}
      </div>

      <div>

        <strong>
          {title}
        </strong>

        <p>
          {text}
        </p>

      </div>

    </div>
  );
};


/* =========================================================
   IMPACT CARD
========================================================= */

const ImpactCard = ({
  icon,
  title,
  value,
  text,
}) => {

  return (

    <div className="impact-card-modern">

      <div className="impact-icon-modern">
        {icon}
      </div>

      <div>

        <span>
          {title}
        </span>

        <strong>
          {value}
        </strong>

        <small>
          {text}
        </small>

      </div>

    </div>
  );
};


/* =========================================================
   QUICK ACTIONS
========================================================= */

const QuickActions = ({
  navigate,
  role,
}) => {

  const actions = [];


  /* Collections */

  actions.push({
    icon: "📋",
    title: "Collections",
    description: "Manage collection requests",
    path: "/collections",
  });


  /* Facility Manager */

  if (
    role === "FACILITY_MANAGER"
  ) {

    actions.push({
      icon: "🏭",
      title: "Facilities",
      description: "Manage recycling facilities",
      path: "/facilities",
    });


    actions.push({
      icon: "⚙",
      title: "Processing",
      description: "Track waste processing",
      path: "/processing",
    });

  }


  /* Contributor */

  if (
    role === "CONTRIBUTOR"
  ) {

    actions.push({
      icon: "🎁",
      title: "Rewards",
      description: "View your reward information",
      path: "/rewards",
    });

  }


  return (

    <section className="quick-actions-section">

      <SectionTitle
        eyebrow="SHORTCUTS"
        title="Quick Actions"
        subtitle="Quickly access the most important RecycleX sections."
      />


      <div className="quick-actions-grid">

        {actions.map((action) => (

          <QuickAction
            key={action.path}
            icon={action.icon}
            title={action.title}
            description={action.description}
            onClick={() =>
              navigate(action.path)
            }
          />

        ))}

      </div>

    </section>
  );
};


/* =========================================================
   QUICK ACTION CARD
========================================================= */

const QuickAction = ({
  icon,
  title,
  description,
  onClick,
}) => {

  return (

    <button
      className="quick-action-modern"
      onClick={onClick}
      type="button"
    >

      <span className="quick-action-icon">
        {icon}
      </span>


      <span className="quick-action-content">

        <strong>
          {title}
        </strong>

        <small>
          {description}
        </small>

      </span>


      <span className="quick-action-arrow">
        →
      </span>

    </button>
  );
};


/* =========================================================
   EMPTY STATE
========================================================= */

const EmptyState = ({
  icon,
  text,
  button,
  onClick,
}) => {

  return (

    <div className="empty-state-modern">

      <span>
        {icon}
      </span>

      <p>
        {text}
      </p>


      {button && (

        <button
          type="button"
          onClick={onClick}
        >
          {button}
        </button>

      )}

    </div>
  );
};


/* =========================================================
   MATERIAL ICON
========================================================= */

const getMaterialIcon = (
  material
) => {

  const value =
    String(material || "")
      .toUpperCase();


  if (
    value.includes("ORGANIC")
  ) {
    return "🌱";
  }


  if (
    value.includes("RECYCLABLE")
  ) {
    return "♻";
  }


  if (
    value.includes("HAZARDOUS")
  ) {
    return "⚠";
  }


  if (
    value.includes("NON_RECYCLABLE")
  ) {
    return "🗑";
  }


  return "📦";
};


/* =========================================================
   MATERIAL CSS CLASS
========================================================= */

const getMaterialClass = (
  material
) => {

  const value =
    String(material || "")
      .toUpperCase();


  if (
    value.includes("ORGANIC")
  ) {
    return "organic";
  }


  if (
    value.includes("RECYCLABLE")
  ) {
    return "recyclable";
  }


  if (
    value.includes("HAZARDOUS")
  ) {
    return "hazardous";
  }


  if (
    value.includes("NON_RECYCLABLE")
  ) {
    return "non-recyclable";
  }


  return "other";
};


/* =========================================================
   MATERIAL NAME FORMATTER
========================================================= */

const formatMaterialName = (
  material
) => {

  return String(material || "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase()
    );
};


/* =========================================================
   ROLE FORMATTER
========================================================= */

const formatRole = (
  role
) => {

  return String(role || "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase()
    );
};


/* =========================================================
   EXPORT
========================================================= */

export default StatCards;