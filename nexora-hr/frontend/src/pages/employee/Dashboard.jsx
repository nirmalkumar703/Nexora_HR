import { useAuth } from "../../hooks/useAuth";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="employee-dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-label">Employee Portal</p>
          <h1>Welcome, {user?.full_name || user?.email}</h1>
          <p className="dashboard-subtitle">
            Here's an overview of your HR information.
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

        {/* Quick Stats */}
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
              Department
            </span>

            <strong className="stat-value">
              {user?.department || "Not assigned"}
            </strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              Designation
            </span>

            <strong className="stat-value">
              {user?.designation || "Not assigned"}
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

        {/* Attendance */}
        <section className="dashboard-section">
          <div className="section-header">
            <div>
              <h2>Today's Attendance</h2>
              <p>
                Manage your attendance for today.
              </p>
            </div>
          </div>

          <div className="attendance-card">
            <div>
              <span className="status-label">
                Current Status
              </span>

              <strong className="attendance-status">
                Not checked in
              </strong>
            </div>

            <div className="attendance-actions">
              <button className="primary-button">
                Check In
              </button>

              <button
                className="secondary-button"
                disabled
              >
                Check Out
              </button>
            </div>
          </div>
        </section>

        {/* Leave */}
        <section className="dashboard-section">
          <div className="section-header">
            <div>
              <h2>Leave</h2>
              <p>
                Manage your leave requests.
              </p>
            </div>

            <button className="secondary-button">
              Apply Leave
            </button>
          </div>

          <div className="cards-grid">

            <div className="info-card">
              <span>Pending Requests</span>
              <strong>0</strong>
            </div>

            <div className="info-card">
              <span>Approved Requests</span>
              <strong>0</strong>
            </div>

            <div className="info-card">
              <span>Rejected Requests</span>
              <strong>0</strong>
            </div>

          </div>
        </section>

        {/* Salary */}
        <section className="dashboard-section">
          <div className="section-header">
            <div>
              <h2>Salary</h2>
              <p>
                Your salary information will appear here.
              </p>
            </div>
          </div>

          <div className="salary-placeholder">
            <span>Net Salary</span>
            <strong>Not available</strong>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;