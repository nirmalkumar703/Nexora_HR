import { useEffect, useState } from "react";

import {
  getAllLeaveRequests,
  approveLeaveRequest,
  rejectLeaveRequest,
} from "../../services/leaveService";

function LeaveRequests() {
  const [leaves, setLeaves] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [selectedLeave, setSelectedLeave] =
    useState(null);

  const [rejectComment, setRejectComment] =
    useState("");

  const [showRejectModal, setShowRejectModal] =
    useState(false);

  useEffect(() => {
    loadLeaveRequests();
  }, []);

  async function loadLeaveRequests() {
    try {
      setLoading(true);
      setError("");

      const response =
        await getAllLeaveRequests();

      if (response.success) {
        setLeaves(response.data || []);
      }
    } catch (error) {
      console.error(
        "HR leave loading error:",
        error
      );

      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleApprove(id) {
    const confirmed = window.confirm(
      "Are you sure you want to approve this leave request?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      const response =
        await approveLeaveRequest(id);

      if (response.success) {
        setMessage(
          "Leave request approved successfully."
        );

        await loadLeaveRequests();
      }
    } catch (error) {
      console.error(
        "Approve leave error:",
        error
      );

      setError(error.message);
    } finally {
      setActionLoading(false);
    }
  }

  function openRejectModal(leave) {
    setSelectedLeave(leave);
    setRejectComment("");
    setShowRejectModal(true);
    setError("");
    setMessage("");
  }

  function closeRejectModal() {
    if (actionLoading) {
      return;
    }

    setShowRejectModal(false);
    setSelectedLeave(null);
    setRejectComment("");
  }

  async function handleReject() {
    if (!selectedLeave) {
      return;
    }

    if (!rejectComment.trim()) {
      setError(
        "HR comment is required when rejecting a leave request."
      );
      return;
    }

    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      const response =
        await rejectLeaveRequest(
          selectedLeave.id,
          rejectComment.trim()
        );

      if (response.success) {
        setMessage(
          "Leave request rejected successfully."
        );

        closeRejectModal();

        await loadLeaveRequests();
      }
    } catch (error) {
      console.error(
        "Reject leave error:",
        error
      );

      setError(error.message);
    } finally {
      setActionLoading(false);
    }
  }

  function formatDate(date) {
    if (!date) {
      return "-";
    }

    return new Intl.DateTimeFormat(
      "en-IN",
      {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }
    ).format(new Date(date));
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
      <div className="hr-leave-page">
        <p>
          Loading leave requests...
        </p>
      </div>
    );
  }

  return (
    <div className="hr-leave-page">

      {/* Header */}

      <div className="hr-leave-header">

        <div>
          <p className="dashboard-label">
            HR Portal
          </p>

          <h1>
            Leave Requests
          </h1>

          <p>
            Review and manage employee leave
            requests.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={loadLeaveRequests}
          disabled={loading}
        >
          Refresh
        </button>

      </div>


      {/* Messages */}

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


      {/* Statistics */}

      <section className="stats-grid">

        <div className="stat-card">
          <span className="stat-label">
            Pending
          </span>

          <strong className="stat-value">
            {pendingCount}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            Approved
          </span>

          <strong className="stat-value">
            {approvedCount}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            Rejected
          </span>

          <strong className="stat-value">
            {rejectedCount}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            Total Requests
          </span>

          <strong className="stat-value">
            {leaves.length}
          </strong>
        </div>

      </section>


      {/* Leave Requests */}

      <section className="dashboard-section">

        <div className="section-header">

          <div>
            <h2>
              Employee Leave Requests
            </h2>

            <p>
              Review pending and previous leave
              applications.
            </p>
          </div>

        </div>


        {leaves.length === 0 ? (
          <div className="leave-empty">
            No leave requests found.
          </div>
        ) : (
          <div className="hr-leave-table-wrapper">

            <table className="hr-leave-table">

              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Dates</th>
                  <th>Remarks</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {leaves.map((leave) => (
                  <tr key={leave.id}>

                    <td>
                      <div className="hr-employee-cell">

                        <strong>
                          {leave.full_name ||
                            "Unknown Employee"}
                        </strong>

                        <span>
                          {leave.employee_code ||
                            "-"}
                        </span>

                        <small>
                          {leave.email ||
                            ""}
                        </small>

                      </div>
                    </td>


                    <td>
                      {leave.leave_type}
                    </td>


                    <td>
                      <div className="hr-date-cell">
                        <span>
                          {formatDate(
                            leave.start_date
                          )}
                        </span>

                        <span>
                          →
                        </span>

                        <span>
                          {formatDate(
                            leave.end_date
                          )}
                        </span>
                      </div>
                    </td>


                    <td>
                      <div className="hr-remarks">
                        {leave.remarks ||
                          "-"}
                      </div>
                    </td>


                    <td>

                      <span
                        className={`leave-status leave-status-${leave.status.toLowerCase()}`}
                      >
                        {leave.status}
                      </span>

                    </td>


                    <td>

                      {leave.status ===
                      "Pending" ? (
                        <div className="hr-leave-actions">

                          <button
                            type="button"
                            className="primary-button"
                            onClick={() =>
                              handleApprove(
                                leave.id
                              )
                            }
                            disabled={
                              actionLoading
                            }
                          >
                            Approve
                          </button>

                          <button
                            type="button"
                            className="danger-button"
                            onClick={() =>
                              openRejectModal(
                                leave
                              )
                            }
                            disabled={
                              actionLoading
                            }
                          >
                            Reject
                          </button>

                        </div>
                      ) : (
                        <span className="completed-action">
                          {leave.hr_comment
                            ? leave.hr_comment
                            : "Completed"}
                        </span>
                      )}

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </section>


      {/* Reject Modal */}

      {showRejectModal &&
        selectedLeave && (
          <div className="leave-modal-overlay">

            <div className="leave-modal">

              <div className="leave-modal-header">

                <div>
                  <h2>
                    Reject Leave Request
                  </h2>

                  <p>
                    {selectedLeave.full_name ||
                      "Employee"}
                  </p>
                </div>

                <button
                  type="button"
                  className="modal-close-button"
                  onClick={
                    closeRejectModal
                  }
                  disabled={
                    actionLoading
                  }
                >
                  ×
                </button>

              </div>


              <div className="leave-modal-content">

                <div className="leave-modal-summary">

                  <div>
                    <span>
                      Leave Type
                    </span>

                    <strong>
                      {
                        selectedLeave.leave_type
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Dates
                    </span>

                    <strong>
                      {formatDate(
                        selectedLeave.start_date
                      )}
                      {" → "}
                      {formatDate(
                        selectedLeave.end_date
                      )}
                    </strong>
                  </div>

                </div>


                <div className="form-group">

                  <label htmlFor="hr_comment">
                    HR Comment
                  </label>

                  <textarea
                    id="hr_comment"
                    value={
                      rejectComment
                    }
                    onChange={(event) =>
                      setRejectComment(
                        event.target.value
                      )
                    }
                    placeholder="Enter the reason for rejecting this leave request"
                    rows="5"
                    disabled={
                      actionLoading
                    }
                  />

                </div>

              </div>


              <div className="leave-modal-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={
                    closeRejectModal
                  }
                  disabled={
                    actionLoading
                  }
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="danger-button"
                  onClick={
                    handleReject
                  }
                  disabled={
                    actionLoading ||
                    !rejectComment.trim()
                  }
                >
                  {actionLoading
                    ? "Rejecting..."
                    : "Reject Leave"}
                </button>

              </div>

            </div>

          </div>
        )}

    </div>
  );
}

export default LeaveRequests;