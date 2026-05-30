// pages/Dashboard.jsx
import { useEffect, useState } from "react";
import getTickets from "../api/getTickets";
import type { Ticket } from "../types";
import Chart from "../components/Chart";
import { socket } from '../api/socket';


export default function Dashboard() {
const [ticketData, setTicketData] = useState<[Ticket]>();

let [openTickets,resolvedTickets ,inprgTickets] = [0,0,0];


ticketData?.forEach((ticket)=>{
      if(ticket.status === 'open')
          openTickets++;
      else if(ticket.status === 'resolved')
          resolvedTickets++;
      else if(ticket.status === 'inprogress')
          inprgTickets++;
    }
);

useEffect(()=>{
  
  getTickets()
    .then((response)=> response.json())
    .then((res)=> setTicketData(res))
    .catch(err=>console.log(err))
    .finally(()=>console.log(ticketData))

},[])


  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500">Open Tickets</p>
        <h1 className="text-2xl font-bold">{openTickets}</h1>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500">In Progress</p>
        <h1 className="text-2xl font-bold">{inprgTickets}</h1>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500">Resolved</p>
        <h1 className="text-2xl font-bold">{resolvedTickets}</h1>
      </div>
      <Chart tickets = {ticketData}/>
    </div>
  );
}