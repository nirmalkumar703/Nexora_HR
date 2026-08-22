import { useEffect, useState } from "react";

import LeaveForm from "../../components/leave/LeaveForm";
import LeaveTable from "../../components/leave/LeaveTable";

import {
  getMyLeaveRequests,
  createLeaveRequest,
} from "../../services/leaveService";

function Leave() {
  const [leaves, setLeaves] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [message, setMessage] =
    useState("");

  useEffect(() => {
    loadLeaves();
  }, []);

  async function loadLeaves() {
    try {
      setLoading(true);
      setError("");

      const response =
        await getMyLeaveRequests();

      if (response.success) {
        setLeaves(response.data || []);
      }
    } catch (error) {
      console.error(
        "Leave loading error:",
        error
      );

      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(formData) {
    try {
      setSubmitting(true);
      setError("");
      setMessage("");

      const response =
        await createLeaveRequest(formData);

      if (response.success) {
        setLeaves((previous) => [
          response.data,
          ...previous,
        ]);

        setMessage(
          "Leave request submitted successfully."
        );
      }
    } catch (error) {
      console.error(
        "Leave submission error:",
        error
      );

      setError(error.message);

      throw error;
    } finally {
      setSubmitting(false);
    }
  }

  const pendingCount = leaves.filter(
    (leave) =>
      leave.status === "Pending"
  ).length;

  const approvedCount = leaves.filter(
    (leave) =>
      leave.status === "Approved"
  ).length;

  const rejectedCount = leaves.filter(
    (leave) =>
      leave.status === "Rejected"
  ).length;

  if (loading) {
    return (
      <div className="leave-page">
        <p>Loading leave information...</p>
      </div>
    );
  }

  return (
    <div className="leave-page">

      {/* Header */}

      <div className="leave-page-header">

        <div>
          <p className="dashboard-label">
            Employee Portal
          </p>

          <h1>Leave Management</h1>

          <p>
            Apply for leave and track your
            requests.
          </p>
        </div>

      </div>

      {/* Statistics */}

      <section className="stats-grid">

        <div className="stat-card">
          <span className="stat-label">
            Pending Requests
          </span>

          <strong className="stat-value">
            {pendingCount}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            Approved Requests
          </span>

          <strong className="stat-value">
            {approvedCount}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            Rejected Requests
          </span>

          <strong className="stat-value">
            {rejectedCount}
          </strong>
        </div>

      </section>

      {/* Apply Leave */}

      <section className="dashboard-section">

        <div className="section-header">

          <div>
            <h2>
              Apply for Leave
            </h2>

            <p>
              Submit a new leave request.
            </p>
          </div>

        </div>

        <div className="leave-form-container">

          <LeaveForm
            onSubmit={handleSubmit}
            loading={submitting}
          />

        </div>

        {message && (
          <div className="profile-success">
            {message}
          </div>
        )}

        {error && (
          <div className="profile-error">
            {error}
          </div>
        )}

      </section>

      {/* Leave History */}

      <section className="dashboard-section">

        <div className="section-header">

          <div>
            <h2>
              My Leave Requests
            </h2>

            <p>
              Track the status of your leave
              applications.
            </p>
          </div>

        </div>

        <LeaveTable
          leaves={leaves}
        />

      </section>

    </div>
  );
}

export default Leave;
