import { useState, useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";
import SectionHeader from "../components/SectionHeader.jsx";
import EmployeeCard from "../components/EmployeeCard.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/users";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUnauthorized, setIsUnauthorized] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setIsUnauthorized(true);
        setError("ამ გვერდის სანახავად საჭიროა ავტორიზაცია.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setEmployees(response.data);
      } catch (err) {
        if (err.response?.status === 401) {
          setIsUnauthorized(true);
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          window.dispatchEvent(new Event("authChange"));
        }
        setError(
          err.response?.data?.message ||
            "მომხმარებლების ჩატვირთვა ბექენდიდან ვერ მოხერხდა"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter((employee) => {
    const q = searchQuery.toLowerCase();
    const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();
    return (
      fullName.includes(q) ||
      employee.role?.toLowerCase().includes(q) ||
      employee.email?.toLowerCase().includes(q)
    );
  });

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          number="05"
          title="მომხმარებლები (Users)"
          subtitle={`დაცული API ენდფოინთი (JWT): ${API_URL}`}
        />

        {loading && (
          <p className="status-message">იტვირთება მომხმარებელთა სია...</p>
        )}

        {error && (
          <div className="status-message error-text">
            <p>{error}</p>
            {isUnauthorized && (
              <div style={{ marginTop: "16px" }}>
                <Link to="/auth" className="btn-primary">
                  შესვლა / რეგისტრაცია
                </Link>
              </div>
            )}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="ძებნა სახელით, გვარით, პოზიციით ან მეილით..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery("")}
                >
                  გასუფთავება
                </button>
              )}
            </div>

            <p className="results-count">
              ნაპოვნია: {filteredEmployees.length} მომხმარებელი
            </p>

            {filteredEmployees.length > 0 ? (
              <div className="projects-grid">
                {filteredEmployees.map((employee) => (
                  <EmployeeCard key={employee._id} employee={employee} />
                ))}
              </div>
            ) : (
              <p className="status-message">
                თქვენი მოთხოვნით მომხმარებელი ვერ მოიძებნა.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}