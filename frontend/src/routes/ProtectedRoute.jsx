import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRole }) {
  const { user, loading } = useAuth();
  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    if (user.role === "candidate") {
      return <Navigate to="/candidate/dashboard" replace />;
    }

    if (user.role === "interviewer") {
      return <Navigate to="/interviewer/dashboard" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;
