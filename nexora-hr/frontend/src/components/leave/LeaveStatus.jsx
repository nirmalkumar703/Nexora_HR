function LeaveStatus({ status }) {
  const className = `leave-status leave-status-${status.toLowerCase()}`;

  return (
    <span className={className}>
      {status}
    </span>
  );
}

export default LeaveStatus;
