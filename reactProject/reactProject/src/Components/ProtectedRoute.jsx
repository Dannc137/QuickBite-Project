import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import toast from 'react-hot-toast';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) {
    toast.dismiss();
    toast.error('Login to continue.');
    return <Navigate to="/login" replace />;
  }

  return children;
}
