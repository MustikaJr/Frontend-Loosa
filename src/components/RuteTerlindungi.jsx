import { Navigate } from "react-router";
import { useAuth } from "../AuthContext.jsx";

function RuteTerlindungi({ children }) {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/masuk" replace />;
  }
  return children;
}

export default RuteTerlindungi;