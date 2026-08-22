import LeaveStatus from "./LeaveStatus";

function LeaveCard({ leave }) {
  function formatDate(date) {
    if (!date) {
      return "-";
    }
  
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(date));
  }

  return (
    <div className="leave-card">

      <div className="leave-card-header">

        <div>
          <span className="leave-type">
            {leave.leave_type}
          </span>

          <h3>
            {formatDate(leave.start_date)}
            {" → "}
            {formatDate(leave.end_date)}
          </h3>
        </div>

        <LeaveStatus
          status={leave.status}
        />

      </div>

      {leave.remarks && (
        <div className="leave-remarks">
          <span>Remarks</span>
          <p>{leave.remarks}</p>
        </div>
      )}

      {leave.hr_comment && (
        <div className="leave-hr-comment">
          <span>HR Comment</span>
          <p>{leave.hr_comment}</p>
        </div>
      )}

    </div>
  );
}

export default LeaveCard;
