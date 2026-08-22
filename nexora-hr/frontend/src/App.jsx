import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import EmployeeAttendance from "./pages/employee/Attendance";

import Login from "./pages/auth/Login";
import EmployeeDashboard from "./pages/employee/Dashboard";
import EmployeeProfile from "./pages/employee/Profile";
import HRDashboard from "./pages/hr/Dashboard";
import EmployeeLeave from "./pages/employee/Leave";
import LeaveRequests from "./pages/hr/LeaveRequests";
import ProtectedRoute from "./components/common/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* Authentication */}

          <Route
            path="/login"
            element={<Login />}
          />

          {/* Employee Dashboard */}

          <Route
            path="/employee/dashboard"
            element={
              <ProtectedRoute
                allowedRoles={["EMPLOYEE"]}
              >
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />

          {/* Employee Profile */}

          <Route
            path="/employee/profile"
            element={
              <ProtectedRoute
                allowedRoles={["EMPLOYEE"]}
              >
                <EmployeeProfile />
              </ProtectedRoute>
            }
          />

          {/* HR Dashboard */}

          <Route
            path="/hr/dashboard"
            element={
              <ProtectedRoute
                allowedRoles={["HR"]}
              >
                <HRDashboard />
              </ProtectedRoute>
            }
          />

          {/* Default */}

          <Route
            path="/"
            element={
              <Navigate
                to="/login"
                replace
              />
            }
          />

          {/* Unknown routes */}

          <Route
            path="*"
            element={
              <Navigate
                to="/login"
                replace
              />
            }
          />

<Route
  path="/employee/attendance"
  element={
    <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
      <EmployeeAttendance />
    </ProtectedRoute>
  }
/>

<Route
  path="/employee/leave"
  element={
    <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
      <EmployeeLeave />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/leave-requests"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <LeaveRequests />
    </ProtectedRoute>
  }
/>
<Route
  path="/hr/leave-requests"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <LeaveRequests />
    </ProtectedRoute>
  }
/>

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;