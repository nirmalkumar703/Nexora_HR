import LeaveStatus from "./LeaveStatus";

function LeaveTable({ leaves }) {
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

  if (leaves.length === 0) {
    return (
      <div className="leave-empty">
        No leave requests found.
      </div>
    );
  }

  return (
    <div className="leave-table-wrapper">
      <table className="leave-table">

        <thead>
          <tr>
            <th>Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Remarks</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>

              <td>
                {leave.leave_type}
              </td>

              <td>
                {formatDate(
                  leave.start_date
                )}
              </td>

              <td>
                {formatDate(
                  leave.end_date
                )}
              </td>

              <td>
                <LeaveStatus
                  status={leave.status}
                />
              </td>

              <td>
                {leave.remarks || "-"}
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default LeaveTable;
