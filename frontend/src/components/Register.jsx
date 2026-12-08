import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import authService from "../services/authService";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "CONTRIBUTOR",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await authService.register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      console.log("Registration response:", response);

      toast.success("Registration successful!");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      console.error("Registration error:", error);
      console.error("Response:", error.response?.data);

      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        {/* Logo */}
        <div className="register-logo">
          ♻
        </div>

        <h1>Join RecycleX</h1>

        <p className="register-subtitle">
          Create your account and help build a cleaner,
          greener future.
        </p>

        <form
          onSubmit={handleSubmit}
          className="register-form"
        >

          {/* Username */}
          <div className="form-group">
            <label>Username</label>

            <input
              type="text"
              name="username"
              className="register-input"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              className="register-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              className="register-input"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={4}
            />
          </div>

          {/* Role */}
          <div className="form-group">
            <label>Role</label>

            <select
              name="role"
              className="register-input"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="CONTRIBUTOR">
                Contributor
              </option>

              <option value="COLLECTION_AGENT">
                Collection Agent
              </option>

              <option value="FACILITY_MANAGER">
                Facility Manager
              </option>

              <option value="RECYCLING_COORDINATOR">
                Recycling Coordinator
              </option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="register-button"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>
        </form>

        {/* Login link */}
        <div className="register-divider">
          <span>Already have an account?</span>
        </div>

        <Link
          to="/login"
          className="register-login-link"
        >
          ← Back to Login
        </Link>

        <div className="register-footer">
          🌱 Together for a cleaner planet
        </div>

      </div>
    </div>
  );
};

export default Register;