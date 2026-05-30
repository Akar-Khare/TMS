// components/Sidebar.jsx
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="min-h-screen w-64 bg-gray-900 text-white flex flex-col">
      <h1 className="text-xl font-bold p-4">TicketPro</h1>

      <nav className="flex flex-col gap-2 p-2">
        <NavLink to="/dashboard" className="p-2 rounded hover:bg-gray-700">
          Dashboard
        </NavLink>
        <NavLink to="/tickets" className="p-2 rounded hover:bg-gray-700">
          Tickets
        </NavLink>
      </nav>
    </div>
  );
}