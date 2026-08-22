function CheckInOut({
  attendance,
  onCheckIn,
  onCheckOut,
  loading,
}) {
  const isCheckedIn = Boolean(attendance?.check_in);
  const isCheckedOut = Boolean(attendance?.check_out);

  return (
    <div className="attendance-card">

      <div className="attendance-info">
        <span className="status-label">
          Today's Status
        </span>

        <strong className="attendance-status">
          {!isCheckedIn
            ? "Not checked in"
            : isCheckedOut
              ? "Attendance completed"
              : "Checked in"}
        </strong>

        {attendance?.check_in && (
          <span className="attendance-time">
            Check-in:{" "}
            {new Date(
              attendance.check_in
            ).toLocaleTimeString()}
          </span>
        )}

        {attendance?.check_out && (
          <span className="attendance-time">
            Check-out:{" "}
            {new Date(
              attendance.check_out
            ).toLocaleTimeString()}
          </span>
        )}
      </div>

      <div className="attendance-actions">

  <button
    type="button"
    className="primary-button"
    onClick={onCheckIn}
    disabled={loading || isCheckedIn}
  >
    {loading && !isCheckedIn
      ? "Checking in..."
      : "Check In"}
  </button>

  <button
    type="button"
    className="secondary-button"
    onClick={onCheckOut}
    disabled={
      loading ||
      !isCheckedIn ||
      isCheckedOut
    }
  >
    {loading && isCheckedIn && !isCheckedOut
      ? "Checking out..."
      : "Check Out"}
  </button>

</div>
    </div>
  );
}

export default CheckInOut;
