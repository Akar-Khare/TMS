import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import { useQuery } from "@tanstack/react-query";
import getPaginatedTickets from "../api/getPaginatedTickets";
import type { Ticket, PaginatedTickets } from "../types";
import TicketCard from "../components/TicketCard";
import { useAuthStore } from "../store/authStore";
import { canCreateTicket } from "../utils/permissions";

 const fetchTickets = async (
  page: number,
  status: string,
  search: string,
  // fn: Dispatch<SetStateAction<[Ticket] | null>>
): Promise<PaginatedTickets> => {
  const res = await getPaginatedTickets(search, status, String(page), '5');
  // fn(res.data);
  const jsonData = await res.json(); 
  console.log(jsonData)
  const newData = { data: [...jsonData], page, total:4, totalPages:1};
  return (newData);
};



export default function Tickets() {
  
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();
    // 🔍 Filters
    const [status, setStatus] = useState<string>("all");
    // 📄 Pagination
    const [page, setPage] = useState<number>(1);

 
  
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState<string>("");
// let timer:any;
  useEffect(() => {
    // let timer;
    // clearTimeout(timer);
    const timer= setTimeout(() => {
      console.log("TIMER")
    setSearch(searchInput);
    setPage(1);
  }, 1000);

  return () => clearTimeout(timer);
}, [searchInput]);


  const { data, isLoading, error } = useQuery<PaginatedTickets>({
    queryKey: ["tickets", page, status, search],
    queryFn: () => fetchTickets(page, status, search),
    placeholderData: (prev) => prev
  });

   console.log(error)

  if (isLoading) return <p>Loading...</p>;
  

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Tickets</h1>

        {canCreateTicket(user?.role) && (
          <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={()=>navigate("/tickets/create")}>
            Create Ticket
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1); // reset page
          }}
          className="border px-2 py-1 rounded"
        >
          <option value="all">All</option>
          <option value="open">Open</option>
          <option value="inprogress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>

        <input
          placeholder="Search tickets..."
          value={searchInput}
          onChange={(e) => {
            e.preventDefault();
            setSearchInput(e.target.value);
            // setPage(1);
          }}
          className="border px-2 py-1 rounded"
        />
      </div>

      {/* Ticket List */}
      <div className="grid gap-4">
        {
        
        data && data?.data.length ? (
          data.data.map((ticket: Ticket) => (
            <TicketCard key={ticket.ticketnum} ticket={ticket} />
          ))
        ) : (
          <p>No tickets found</p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>
          Page {data?.page} of {data?.totalPages}
        </span>

        <button
          disabled={page === data?.totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}