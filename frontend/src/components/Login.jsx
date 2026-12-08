import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../store/slices/authSlice";
import "./Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        login({
          username,
          password,
        })
      ).unwrap();

      navigate("/");
    } catch (error) {
      // Error is already stored in Redux
    }
  };

  return (
    <div className="login-page">

      {/* =========================================
          BACKGROUND EFFECTS
      ========================================= */}

      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      <div className="glow glow-3"></div>

      {/* Floating eco icons */}
      <div className="floating-leaf leaf-1">
        🍃
      </div>

      <div className="floating-leaf leaf-2">
        🌿
      </div>

      <div className="floating-leaf leaf-3">
        ♻
      </div>


      {/* =========================================
          LEFT BRAND SECTION
      ========================================= */}

      <section className="brand-section">

        <div className="brand-content">

          {/* Badge */}
          <div className="brand-badge">

            <span className="badge-icon">
              ♻
            </span>

            Smart Waste Management

          </div>


          {/* Main Title */}
          <h1 className="brand-title">
            RecycleX
            <span>
              Recycle Smarter.
            </span>
          </h1>


          {/* Description */}
          <p className="brand-description">
            A smart digital platform that connects
            contributors, collection agents,
            recycling coordinators, and facilities
            to manage the complete waste recycling
            journey efficiently.
          </p>


          {/* Feature Cards */}
          <div className="feature-grid">

            <div className="feature-card">

              <div className="feature-icon">
                ♻️
              </div>

              <div>
                <h3>
                  Smart Recycling
                </h3>

                <p>
                  Manage waste efficiently
                </p>
              </div>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                📦
              </div>

              <div>
                <h3>
                  Easy Collection
                </h3>

                <p>
                  Track collection requests
                </p>
              </div>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                ⭐
              </div>

              <div>
                <h3>
                  Earn Rewards
                </h3>

                <p>
                  Get rewarded for recycling
                </p>
              </div>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                🌱
              </div>

              <div>
                <h3>
                  Greener Future
                </h3>

                <p>
                  Support sustainable living
                </p>
              </div>

            </div>

          </div>


          {/* Statistics */}
          <div className="brand-stats">

            <div className="stat-item">

              <strong>
                4
              </strong>

              <span>
                User Roles
              </span>

            </div>


            <div className="stat-divider"></div>


            <div className="stat-item">

              <strong>
                5+
              </strong>

              <span>
                Core Modules
              </span>

            </div>


            <div className="stat-divider"></div>


            <div className="stat-item">

              <strong>
                100%
              </strong>

              <span>
                Digital Tracking
              </span>

            </div>

          </div>

        </div>


        {/* Footer */}
        <div className="brand-footer">
          RecycleX • Turning Waste into Resources
        </div>

      </section>


      {/* =========================================
          RIGHT LOGIN SECTION
      ========================================= */}

      <section className="login-section">

        <div className="login-card">


          {/* =====================================
              LOGO
          ===================================== */}

          <div className="login-logo-area">

            <div className="logo-ring"></div>

            <div className="login-logo">
              ♻
            </div>

          </div>


          {/* =====================================
              HEADING
          ===================================== */}

          <div className="login-heading">

            <p className="welcome-small">
              WELCOME BACK
            </p>

            <h2>
              Welcome to RecycleX
            </h2>

            <p>
              Smart Recycling & Waste Management
            </p>

          </div>


          {/* =====================================
              LOGIN FORM
          ===================================== */}

          <form
            onSubmit={handleSubmit}
            className="login-form"
          >


            {/* Username */}
            <div className="input-group">

              <label>
                Username
              </label>

              <div className="input-container">

                <span className="input-icon">
                  👤
                </span>

                <input
                  type="text"
                  className="input"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  required
                  autoComplete="username"
                />

              </div>

            </div>


            {/* Password */}
            <div className="input-group">

              <label>
                Password
              </label>

              <div className="input-container">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  className="input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(
                      (previous) => !previous
                    )
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

              </div>

            </div>


            {/* =================================
                ERROR MESSAGE
            ================================= */}

            {error && (
              <div
                className="login-error"
                role="alert"
              >
                <span>
                  ⚠️
                </span>

                <span>
                  {error}
                </span>
              </div>
            )}


            {/* =================================
                LOGIN BUTTON
            ================================= */}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="spinner"></span>

                  <span>
                    Logging in...
                  </span>
                </>
              ) : (
                <>
                  <span>
                    Login
                  </span>

                  <span className="arrow">
                    →
                  </span>
                </>
              )}

            </button>

          </form>


          {/* =====================================
              REGISTER
          ===================================== */}

          <div className="register-section">

            <span>
              Don't have an account?
            </span>

            <Link
              to="/register"
              className="register-link"
            >
              Create a New Account →
            </Link>

          </div>


          {/* =====================================
              SECURITY NOTE
          ===================================== */}

          <div className="secure-note">

            <span>
              🔒
            </span>

            <span>
              Your account information is securely protected
            </span>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Login;