import { useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {toast,Toaster} from "react-hot-toast";
import type { Ticket, Comment, TicketStatus } from "../types";
import { useAuthStore } from "../store/authStore";
import { canEditTicket } from "../utils/permissions";
import getTicket from "../api/getTicket";
import addComment from "../api/addComment";
import getComment from "../api/getComment";
import changeStatus from "../api/changeStatus";



// const fetchComments = async (id: string): Promise<Comment[]> => {
//   const res = await apiClient.get(`/tickets/${id}/comments`);
//   return res.data;
// };

export default function TicketDetails() {
  const { id } = useParams<{ id: string }>();
  const user = useAuthStore((state) => state.user);
  const [status, setStatus] = useState<string>();
  const [comment, setComment] = useState<string>("");
  const [ticket, setTicket] = useState<Ticket>();
  const [loading, setLoading] = useState<Boolean>(true);
  const [allcomments, setAllcomments] = useState<[{user: string, comment:string}] | []>([]);
  const statusColor: Record<string, string> = {
    open: "bg-yellow-100 text-yellow-700",
    inprogress: "bg-blue-100 text-blue-700",
    resolved: "bg-green-100 text-green-700",
    inreview : "bg-gray-200 text-gray-400",
    reviewed : "bg-black text-red-400",
  };
const fetchTicket = async (id: string) => {
 
  id 
      && 
        getTicket(id)
          .then((res)=> setTicket(res))
          .then(()=>setLoading(false))
};

 function handleComment(){
    user && 
      user.name && id &&
        addComment(user.name, comment, id)
          .then(()=> setComment(""))
          .then(()=>  refreshComments());
        
 }
 function handleSaveTicket(){

  user?.role != 'user' 
    && status && id &&
      changeStatus(status, id)
        .then(()=> {
          toast.success("Successfully updated the status!")
          fetchTicket(id!);
        }
      )
 }

 function refreshComments(){
      id && getComment(id)
      .then(res=> res.json())
      .then(res=>{
        console.log(res.data)    
        setAllcomments(res.data)
      } 
);
 }

useEffect(()=>{
    refreshComments();
    fetchTicket(id!);
    
},[status])
  // 📡 Ticket data
//   const { data: ticket, isLoading } = useQuery<Ticket>({
//     queryKey: ["ticket", id, trigger],
//     queryFn: () => fetchTicket(id!),
//     enabled: !!id,
//   });

// console.log(ticket)
  if (loading) return <p>Loading...</p>;

  return (
    <><Toaster />
    <div className="max-w-3xl mx-auto">
      {/* 🎫 Ticket Info */}
      <div className="bg-white p-6 rounded-xl shadow">
        <span
          className={`text-xs px-2 py-1 rounded ${
            ticket ? statusColor[ticket.status] : ""
          }`}
        >
          {ticket?.status}
        </span>
        <h1 className="text-2xl font-bold mt-2">{ticket?.title}</h1>

        
        <p  className= "my-4">
          <span className="text-black">Description : </span><span className="text-gray-600">{ticket?.description}</span>
        </p>

        {
        (canEditTicket(user?.role) && ticket?.status !== 'resolved' && (ticket?.status !== 'reviewed' || user?.role != 'reviewer')) 

        && 
        <div>
      <label className=" font-semibold">New Status : <select
          value={status || ticket?.status}
          onChange={(e) => setStatus(e.target.value)}
          className="border px-4 py-1 mx-3 rounded bg-amber-100"
        >
        <option value="open">OPEN</option>
         <option value="inprogress">INPROGRESS</option>
        {ticket?.status === 'reviewed'  && user?.role === 'developer'
       && <option value="resolved">RESOLVED</option>}
       {ticket?.status === 'inprogress'  && user?.role === 'developer'
       &&  <option value="inreview">INREVIEW</option>}
       {ticket?.status === 'inreview' && user?.role === 'reviewer'
       && 
        <option value="reviewed">REVIEWED</option>}
        </select></label>
         <button
            disabled = {status === ticket?.status}
            onClick={() => handleSaveTicket()}
            className="bg-blue-600 text-white px-4 py-1 rounded cursor-pointer"
          >
            Save
          </button>
        </div>
           
        }
           <span className="text-sm text-gray-700">
            Assigned To : 
          <span className="text-sm text-gray-500">
            {ticket?.assignedto || "Unassigned" }
          </span>
           </span>
            
            

          {/* 🔐 RBAC: Change status */}
          {/* {canEditTicket(user?.role) && (
            <select
              onChange={(e) =>
                updateStatusMutation.mutate(e.target.value)
              }
              className="border px-2 py-1 rounded"
              value={ticket?.status}
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          )} */}
        </div>
     

      {/* 💬 Comments */}
      <div className="mt-6 bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-4">Comments</h2>

        <div className="space-y-3">
          {allcomments && allcomments.length>0 && allcomments.map((c,idx) => (
            <div key={idx} className="border-b-4 border-amber-300 pb-2 pl-2">
              <p className="text-sm text-gray-800">{` - "${c.comment}"`}</p>
              <span className="text-xs text-gray-400">
                {`@${c.user}`}
              </span>
            </div>
          ))}
        </div>

        {/* ➕ Add Comment */}
        <div className="mt-4 flex gap-2">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment..."
            className="border px-2 py-1 rounded w-full"
          />
          <button
            onClick={() => handleComment()}
            className="bg-blue-600 text-white px-4 py-1 rounded"
          >
            Send
          </button>
      </div>
      </div>
    </div></>
  );
}