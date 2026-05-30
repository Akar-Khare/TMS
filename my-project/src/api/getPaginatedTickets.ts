const getPaginatedTickets =  (search: string, status: string, page: string, limit : string) => // already login or not



    fetch('http://localhost:5000/tickets?' + new URLSearchParams({
    search,
    status,
    page,
    limit
}).toString(),{
      method:'GET',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      }        
      , credentials:"include"
    });

  

  export default getPaginatedTickets;