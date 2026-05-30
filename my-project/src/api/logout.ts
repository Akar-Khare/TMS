const logout = ()=> // already login or not
    fetch('http://localhost:5000/logout',{
      method:'GET',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      }
     ,
      credentials:"include"
      
    
    })

  export default logout;