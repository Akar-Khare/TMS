import { useNavigate } from "react-router-dom";
import type { Ticket } from "../types";

interface Props {
  ticket: Ticket;
}

export default function TicketCard({ ticket }: Props) {
  const navigate = useNavigate(); // ✅ INSIDE component

  const statusColor: Record<string, string> = {
    open: "bg-yellow-100 text-yellow-700",
    inprogress: "bg-blue-100 text-blue-700",
    resolved: "bg-green-100 text-green-700",
    inreview : "bg-gray-200 text-gray-400",
    reviewed : "bg-black text-red-400",
  };

  return (
    <div
      onClick={() => navigate(`/tickets/${ticket.ticketnum}`)}
      className="bg-white p-4 rounded-xl shadow hover:shadow-md transition cursor-pointer"
    >
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-gray-800">
          {ticket.title}
        </h2>

        <span
          className={`text-xs px-2 py-1 rounded ${
            statusColor[ticket.status]
          }`}
        >
          {ticket.status}
        </span>
      </div>

      <p className="text-gray-500 text-sm mt-2">
        {ticket.description}
      </p>
    </div>
  );
}