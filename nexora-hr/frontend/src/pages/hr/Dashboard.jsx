import { useAuth } from "../../hooks/useAuth";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: "40px" }}>
      <h1>HR Dashboard</h1>

      <p>Welcome, {user?.full_name || user?.email}</p>

      <p>
        Employee ID: {user?.employee_id}
      </p>

      <p>
        Role: {user?.role}
      </p>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;