import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="hr-dashboard">

      <header className="hr-dashboard-header">
        <div>
          <p className="dashboard-label">
            HR PORTAL
          </p>

          <h1>
            HR Dashboard
          </h1>

          <p className="dashboard-subtitle">
            Welcome, {user?.full_name || user?.email}
          </p>
        </div>

        <button
          className="logout-button"
          onClick={logout}
        >
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        {/* HR Information */}
        <section className="stats-grid">

          <div className="stat-card">
            <span className="stat-label">
              Employee ID
            </span>

            <strong className="stat-value">
              {user?.employee_id || "-"}
            </strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              Email
            </span>

            <strong className="stat-value">
              {user?.email || "-"}
            </strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              Role
            </span>

            <strong className="stat-value">
              {user?.role || "-"}
            </strong>
          </div>

        </section>

        {/* HR Management */}
        <section className="dashboard-section">

          <div className="section-header">
            <div>
              <h2>
                HR Management
              </h2>

              <p>
                Manage employee HR operations.
              </p>
            </div>
          </div>

          <div className="cards-grid">

            {/* Leave Management */}
            <div className="info-card">

              <span className="stat-label">
                Leave Management
              </span>

              <strong>
                Review employee leave requests
              </strong>

              <button
                type="button"
                className="primary-button"
                onClick={() =>
                  navigate("/hr/leave-requests")
                }
              >
                Leave Requests
              </button>

            </div>

            {/* Employee Management */}
            <div className="info-card">

              <span className="stat-label">
                Employee Management
              </span>

              <strong>
                Manage employee information
              </strong>

              <button
                type="button"
                className="secondary-button"
                disabled
              >
                Coming Soon
              </button>

            </div>

            {/* Attendance Management */}
            <div className="info-card">

              <span className="stat-label">
                Attendance
              </span>

              <strong>
                View employee attendance
              </strong>

              <button
                type="button"
                className="secondary-button"
                disabled
              >
                Coming Soon
              </button>

            </div>

            {/* Payroll */}
            <div className="info-card">

              <span className="stat-label">
                Payroll
              </span>

              <strong>
                Manage employee salary
              </strong>

              <button
                type="button"
                className="secondary-button"
                disabled
              >
                Coming Soon
              </button>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;