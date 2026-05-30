import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

interface Props {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const user = useAuthStore((state) => state.user);
  const isAuthChecked  = useAuthStore((state) => state.isAuthChecked);

  
  
console.log(isAuthChecked);

  return isAuthChecked ? user?.name ? <>{children}</> :<p>Loading...</p> : <Navigate to="/login" replace />;

  
 

}