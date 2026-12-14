import { useState, useEffect } from "react";
import axios from "axios";
import SectionHeader from "../components/SectionHeader.jsx";
import EmployeeCard from "../components/EmployeeCard.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/users";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get(API_URL);
        setEmployees(response.data);
      } catch (err) {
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
          subtitle={`მონაცემები მიღებულია საკუთარი API-დან: ${API_URL}`}
        />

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

        {loading && <p className="status-message">იტვირთება მომხმარებელთა სია...</p>}
        {error && <p className="status-message error-text">{error}</p>}

        {!loading && !error && (
          <>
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