// import type { TicketStatus } from "../types";

const changeStatus = async (status:string,ticketnum: string)=> 
    fetch('http://localhost:5000/changeStatus',{
      method:'PUT',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      },
      body:JSON.stringify({
        status,ticketnum
      }),
     
      credentials: 'include'
    
    })

  export default changeStatus;
;