const getTicket = (id: string)=> 
    fetch('http://localhost:5000/tickets?'+ new URLSearchParams({
    id
}).toString(),{
      method:'GET',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      }
     ,
      credentials:"include"
      
    
    }).then(res => res.json())

  export default getTicket;