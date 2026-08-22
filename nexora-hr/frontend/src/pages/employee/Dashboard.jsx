import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";

import {
  getMyProfile,
} from "../../services/employeeService";

import {
  getTodayAttendance,
  checkIn,
  checkOut,
} from "../../services/attendanceService";

function Dashboard() {
  const { user, logout } = useAuth();

  const [profile, setProfile] = useState(null);
  const [attendance, setAttendance] = useState(null);

  const [profileLoading, setProfileLoading] =
    useState(true);

  const [attendanceLoading, setAttendanceLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    await Promise.all([
      loadProfile(),
      loadAttendance(),
    ]);
  }

  async function loadProfile() {
    try {
      setProfileLoading(true);

      const response = await getMyProfile();

      if (response.success) {
        setProfile(response.data);
      }
    } catch (error) {
      console.error(
        "Profile loading error:",
        error
      );

      setError(error.message);
    } finally {
      setProfileLoading(false);
    }
  }

  async function loadAttendance() {
    try {
      setAttendanceLoading(true);

      const response =
        await getTodayAttendance();

      if (response.success) {
        setAttendance(response.data);
      }
    } catch (error) {
      console.error(
        "Attendance loading error:",
        error
      );

      setError(error.message);
    } finally {
      setAttendanceLoading(false);
    }
  }

  async function handleCheckIn() {
    try {
      setActionLoading(true);
      setError("");

      const response = await checkIn();

      if (response.success) {
        setAttendance(response.data);
      }
    } catch (error) {
      console.error(
        "Check-in error:",
        error
      );

      setError(error.message);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleCheckOut() {
    try {
      setActionLoading(true);
      setError("");

      const response = await checkOut();

      if (response.success) {
        setAttendance(response.data);
      }
    } catch (error) {
      console.error(
        "Check-out error:",
        error
      );

      setError(error.message);
    } finally {
      setActionLoading(false);
    }
  }

  const employee =
    profile || user;

  const isCheckedIn =
    Boolean(attendance?.check_in);

  const isCheckedOut =
    Boolean(attendance?.check_out);

  function getAttendanceStatus() {
    if (attendanceLoading) {
      return "Loading...";
    }

    if (!attendance) {
      return "Not checked in";
    }

    if (isCheckedOut) {
      return "Attendance completed";
    }

    if (isCheckedIn) {
      return "Checked in";
    }

    return "Not checked in";
  }

  function formatTime(value) {
    if (!value) {
      return "";
    }

    return new Date(value).toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }
    );
  }

  return (
    <div className="employee-dashboard">

      {/* Header */}

      <header className="dashboard-header">

        <div>
          <p className="dashboard-label">
            Employee Portal
          </p>

          <h1>
            Welcome,{" "}
            {employee?.full_name ||
              employee?.email ||
              "Employee"}
          </h1>

          <p className="dashboard-subtitle">
            Here's an overview of your HR
            information.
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
              {employee?.employee_id || "-"}
            </strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              Department
            </span>

            <strong className="stat-value">
              {employee?.department ||
                "Not assigned"}
            </strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              Designation
            </span>

            <strong className="stat-value">
              {employee?.designation ||
                "Not assigned"}
            </strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              Role
            </span>

            <strong className="stat-value">
              {employee?.role || "-"}
            </strong>
          </div>

        </section>

        {/* Attendance */}

        <section className="dashboard-section">

          <div className="section-header">

            <div>
              <h2>
                Today's Attendance
              </h2>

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
                {getAttendanceStatus()}
              </strong>

              {attendance?.check_in && (
                <span className="attendance-time">
                  Check-in:{" "}
                  {formatTime(
                    attendance.check_in
                  )}
                </span>
              )}

              {attendance?.check_out && (
                <span className="attendance-time">
                  Check-out:{" "}
                  {formatTime(
                    attendance.check_out
                  )}
                </span>
              )}

            </div>

            <div className="attendance-actions">

              <button
                type="button"
                className="primary-button"
                onClick={handleCheckIn}
                disabled={
                  attendanceLoading ||
                  actionLoading ||
                  isCheckedIn
                }
              >
                {actionLoading && !isCheckedIn
                  ? "Checking in..."
                  : "Check In"}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={handleCheckOut}
                disabled={
                  attendanceLoading ||
                  actionLoading ||
                  !isCheckedIn ||
                  isCheckedOut
                }
              >
                {actionLoading &&
                isCheckedIn &&
                !isCheckedOut
                  ? "Checking out..."
                  : "Check Out"}
              </button>

            </div>

          </div>

          {error && (
            <div className="profile-error">
              {error}
            </div>
          )}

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

            <button
              type="button"
              className="secondary-button"
            >
              Apply Leave
            </button>

          </div>

          <div className="cards-grid">

            <div className="info-card">
              <span>
                Pending Requests
              </span>

              <strong>0</strong>
            </div>

            <div className="info-card">
              <span>
                Approved Requests
              </span>

              <strong>0</strong>
            </div>

            <div className="info-card">
              <span>
                Rejected Requests
              </span>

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
                Your salary information will
                appear here.
              </p>
            </div>

          </div>

          <div className="salary-placeholder">

            <span>
              Net Salary
            </span>

            <strong>
              Not available
            </strong>

          </div>

        </section>

      </main>
    </div>
  );
}

export default Dashboard;