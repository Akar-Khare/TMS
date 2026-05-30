// components/Topbar.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

  

export default function Topbar() {
const user = useAuthStore((state) => state.user);
const logout = useAuthStore((state) => state.logout);
const navigate = useNavigate();

  useEffect(()=>{

    !user && navigate("/login") 
  }
    ,[user])

  return (
    <div className="h-16 bg-white shadow flex items-center justify-end px-6">
      {/* <input
        placeholder="Search tickets..."
        className="border px-3 py-1 rounded w-1/3"
      /> */}
      {/* <div><p className="font-extrabold">{`${user?.name}'s   Dashboard`}</p></div> */}
      <div className="flex items-center gap-4">
        <span className="text-sm">{user?.name}</span>
        <span className="text-xs font-mono text-blue-400 italic">{user?.role}</span>
        <button className="text-red-500 border-2 rounded-md px-2 py-1" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}