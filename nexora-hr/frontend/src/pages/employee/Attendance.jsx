import { useEffect, useState } from "react";

import CheckInOut from "../../components/attendance/CheckInOut";

import {
  getTodayAttendance,
  checkIn,
  checkOut,
  getAttendanceHistory,
} from "../../services/attendanceService";

function Attendance() {
  const [attendance, setAttendance] = useState(null);
  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadAttendance();
  }, []);

  async function loadAttendance() {
    try {
      setLoading(true);
      setError("");

      const [
        todayResponse,
        historyResponse,
      ] = await Promise.all([
        getTodayAttendance(),
        getAttendanceHistory(),
      ]);

      if (todayResponse.success) {
        setAttendance(todayResponse.data);
      }

      if (historyResponse.success) {
        setHistory(historyResponse.data || []);
      }
    } catch (error) {
      console.error(
        "Attendance loading error:",
        error
      );

      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCheckIn() {
    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      const response = await checkIn();

      if (response.success) {
        setAttendance(response.data);

        setMessage(
          "You have successfully checked in."
        );

        await refreshHistory();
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
      setMessage("");

      const response = await checkOut();

      if (response.success) {
        setAttendance(response.data);

        setMessage(
          "You have successfully checked out."
        );

        await refreshHistory();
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

  async function refreshHistory() {
    try {
      const response =
        await getAttendanceHistory();

      if (response.success) {
        setHistory(response.data || []);
      }
    } catch (error) {
      console.error(
        "History refresh error:",
        error
      );
    }
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  }

  function formatTime(time) {
    if (!time) {
      return "-";
    }

    return new Date(time).toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  }

  if (loading) {
    return (
      <div className="attendance-page">
        <p>Loading attendance...</p>
      </div>
    );
  }

  return (
    <div className="attendance-page">

      <div className="attendance-page-header">
        <div>
          <p className="dashboard-label">
            Employee Portal
          </p>

          <h1>Attendance</h1>

          <p>
            Manage your daily attendance
            and view your attendance history.
          </p>
        </div>
      </div>

      <div className="attendance-content">

        {/* Today's Attendance */}

        <section className="dashboard-section">

          <div className="section-header">
            <div>
              <h2>
                Today's Attendance
              </h2>

              <p>
                Check in when you start work
                and check out when you finish.
              </p>
            </div>
          </div>

          <CheckInOut
            attendance={attendance}
            onCheckIn={handleCheckIn}
            onCheckOut={handleCheckOut}
            loading={actionLoading}
          />

          {error && (
            <div className="profile-error">
              {error}
            </div>
          )}

          {message && (
            <div className="profile-success">
              {message}
            </div>
          )}

        </section>

        {/* Attendance History */}

        <section className="dashboard-section">

          <div className="section-header">
            <div>
              <h2>
                Attendance History
              </h2>

              <p>
                Your previous attendance records.
              </p>
            </div>
          </div>

          <div className="attendance-table-wrapper">

            {history.length === 0 ? (
              <div className="attendance-empty">
                No attendance records found.
              </div>
            ) : (
              <table className="attendance-table">

                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((record) => (
                    <tr key={record.id}>

                      <td>
                        {formatDate(
                          record.attendance_date
                        )}
                      </td>

                      <td>
                        {formatTime(
                          record.check_in
                        )}
                      </td>

                      <td>
                        {formatTime(
                          record.check_out
                        )}
                      </td>

                      <td>
                        <span
                          className={`attendance-badge attendance-${record.status
                            .toLowerCase()
                            .replace("-", "-")}`}
                        >
                          {record.status}
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            )}

          </div>

        </section>

      </div>
    </div>
  );
}

export default Attendance;
