
import type { thisTicket } from "../pages/CreateTicket";

const createTicket = (ticket: thisTicket)=> 
    fetch('http://localhost:5000/tickets',{
      method:'POST',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      }
     ,
      body:JSON.stringify(
        ticket
      ),
      credentials:"include"
      
    
    })

  export default createTicket;