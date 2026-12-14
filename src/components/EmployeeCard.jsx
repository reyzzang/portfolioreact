export default function EmployeeCard({ employee }) {
  const { _id, firstName, lastName, age, role, email } = employee;

  return (
    <article className="project-card employee-card">
      <div>
        <div className="project-top">
          <span className="project-year">ID: {_id ? _id.slice(-6) : "N/A"}</span>
          <span className="project-status">{role}</span>
        </div>
        <h3 className="project-title">
          {firstName} {lastName}
        </h3>
      </div>

      <div className="employee-details">
        <div className="employee-info-row">
          <span className="employee-label">პოზიცია:</span>
          <span>{role}</span>
        </div>
        <div className="employee-info-row">
          <span className="employee-label">ასაკი:</span>
          <span>{age} წელი</span>
        </div>
        {email && (
          <div className="employee-info-row">
            <span className="employee-label">ელფოსტა:</span>
            <a href={`mailto:${email}`} className="employee-link">
              {email}
            </a>
          </div>
        )}
      </div>
    </article>
  );
}