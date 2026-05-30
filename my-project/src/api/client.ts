const client = ()=> // already login or not
    fetch('http://localhost:5000/',{
      method:'GET',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      },
     
      credentials: 'include'
    
    })

  export default client;