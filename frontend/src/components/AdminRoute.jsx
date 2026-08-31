import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Wrap any page with this to require the user to be a LOGGED-IN ADMIN.
// Everyone else gets sent back to the homepage.
const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  return user && user.isAdmin ? children : <Navigate to="/" replace />;
};

export default AdminRoute;
