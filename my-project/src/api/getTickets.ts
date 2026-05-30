const getTickets = ()=> 
    fetch('http://localhost:5000/tickets',{
      method:'GET',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      }
     ,
      credentials:"include"
      
    
    })

  export default getTickets;