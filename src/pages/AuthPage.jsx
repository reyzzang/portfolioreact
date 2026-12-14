import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import SectionHeader from "../components/SectionHeader.jsx";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    role: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const navigate = useNavigate();

  const existingToken = localStorage.getItem("token");
  const existingUser = JSON.parse(localStorage.getItem("user") || "null");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSwitchMode = (mode) => {
    setIsLogin(mode);
    setError(null);
    setSuccess(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChange"));
    setSuccess("თქვენ გამოხვედით სისტემიდან.");
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const endpoint = isLogin
        ? `${API_BASE}/auth/login`
        : `${API_BASE}/auth/register`;

      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : {
            firstName: formData.firstName,
            lastName: formData.lastName,
            age: Number(formData.age),
            role: formData.role,
            email: formData.email,
            password: formData.password,
          };

      const response = await axios.post(endpoint, payload);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      window.dispatchEvent(new Event("authChange"));

      setSuccess(response.data.message || "წარმატებით შესრულდა!");
      setTimeout(() => {
        navigate("/employees");
      }, 800);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "ავტორიზაცია/რეგისტრაცია ვერ მოხერხდა. შეამოწმეთ მონაცემები."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          number="06"
          title={isLogin ? "ავტორიზაცია (Login)" : "რეგისტრაცია (Register)"}
          subtitle="დაცული API რესურსების (Employees) სანახავად გაიარეთ ავტორიზაცია ან შექმენით ახალი ანგარიში"
        />

        {existingToken && existingUser && (
          <div className="auth-status-banner">
            <div>
              <strong>აქტიური სესია:</strong> {existingUser.firstName}{" "}
              {existingUser.lastName} ({existingUser.email})
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleLogout}
            >
              გასვლა (Logout)
            </button>
          </div>
        )}

        <div className="auth-card">
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${isLogin ? "active" : ""}`}
              onClick={() => handleSwitchMode(true)}
            >
              შესვლა (Login)
            </button>
            <button
              type="button"
              className={`auth-tab ${!isLogin ? "active" : ""}`}
              onClick={() => handleSwitchMode(false)}
            >
              რეგისტრაცია (Register)
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <>
                <div className="auth-row">
                  <div className="form-group">
                    <label htmlFor="firstName">სახელი</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      className="search-input"
                      placeholder="მაგ: მათე"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">გვარი</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      className="search-input"
                      placeholder="მაგ: გაფრინდაშვილი"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="auth-row">
                  <div className="form-group">
                    <label htmlFor="age">ასაკი (18-ზე მეტი)</label>
                    <input
                      id="age"
                      name="age"
                      type="number"
                      min="19"
                      className="search-input"
                      placeholder="მაგ: 19"
                      value={formData.age}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="role">პოზიცია (Role)</label>
                    <input
                      id="role"
                      name="role"
                      type="text"
                      className="search-input"
                      placeholder="მაგ: Full-Stack Developer"
                      value={formData.role}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label htmlFor="email">ელფოსტა (Email)</label>
              <input
                id="email"
                name="email"
                type="email"
                className="search-input"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">პაროლი</label>
              <input
                id="password"
                name="password"
                type="password"
                className="search-input"
                placeholder="მინიმუმ 6 სიმბოლო"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {error && <p className="status-message error-text">{error}</p>}
            {success && <p className="status-message success-text">{success}</p>}

            <button
              type="submit"
              className="btn-primary auth-submit"
              disabled={loading}
            >
              {loading
                ? "გთხოვთ დაიცადოთ..."
                : isLogin
                ? "სისტემაში შესვლა"
                : "რეგისტრაცია"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}