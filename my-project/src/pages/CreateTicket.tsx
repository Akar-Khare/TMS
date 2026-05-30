// pages/CreateTicket.tsx
import { useEffect, useState } from "react";
import createTicket from "../api/createTicket";
import { useNavigate } from "react-router-dom";
import {toast,Toaster} from "react-hot-toast";
import type { Role, Ticket } from "../types";
import persons from "../api/persons";
 
export type thisTicket = Omit<Ticket,"ticketnum" | "status">;

export default function CreateTicket() {

 const navigate = useNavigate();
  const [ticket, setTicket] 
  = useState<thisTicket>({title:"", description:"", assignedto:"",category:"",priority:"LOW"});  
  const [devs, setDevs] = useState<[{username:string}]>();
  const [success, isSuccess] = useState<boolean>(false)
  
  const role : Role = "developer";
  console.log(devs)
  useEffect(()=>{

    persons(role)
    .then((response)=>{
      if(response.status != 500)
          return response.json();
      else throw new Error("Failed to Fetch dev list");
    }
    )
    .then((res)=> setDevs(res?.data))
    .catch((err)=> console.log(err))
  }
     ,[])

    const handleChange = (e : any) => {
    const { name, value } = e.target;
    setTicket((prevState) => ({
      ...prevState,
      [name]: value 
    }));
   
  };

  const handleSubmit = async () => {
    if(ticket){
  console.log(Object.keys(ticket))
      createTicket(ticket);
      isSuccess(true);
      toast.success("Ticket created!");
      // Notification.requestPermission()
      // .then(perm =>{
      //   if(perm === "granted"){
      //     new Notification("This is a notification")
      //   }
      // })
      setTimeout(()=>toast.success("Redirecting to Tickets Page!"),1000)
      setTimeout(()=>navigate("/tickets"),2000)
    }
    else console.log("undefined ticket")
  };

  return (
    <div ><Toaster />
      <h1>Create Ticket</h1>
 <div className="align-middle ">
      <input
        className="border p-2 mx-4 align-middle"
        placeholder="Title"
        name = "title"
        onChange={(e) => handleChange(e)}
      />

      <textarea
        className="border p-2 mx-4 align-middle"
        placeholder="Description"
        name = "description"
        onChange={(e) => handleChange(e)}
      />
       <input
        className="border p-2 mx-4 align-middle"
        placeholder="Category"
        name = "category"
        onChange={(e) => handleChange(e)}
      />

    
  
    <label className=" mx-4 font-semibold">Priority : <select
          value={ticket.priority}
          onChange={(e) => handleChange(e)}
          className="border px-2 py-1 rounded"
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
    </select></label>

    

  {devs?.length && 
  
    <label className=" mx-4 font-semibold">Assign To : <select name="assignedto" className="border p-2 rounded" onChange={(e)=>handleChange(e)} >  
    <option disabled selected value=""> -- select an option -- </option>
      {devs.map((dev: {username:string})=>(<option key={devs.indexOf(dev)} value={dev.username}>{dev.username}</option>))}
    </select></label>
    }
</div>
    <button disabled={success}  className="border p-2 text-amber-50 bg-emerald-600 rounded-lg cursor-pointer" onClick={handleSubmit}>Submit</button>
    </div>
  );
}