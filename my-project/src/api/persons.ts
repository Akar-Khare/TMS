

const persons = (role:string)=> // already login or not
    fetch('http://localhost:5000/person?'+ new URLSearchParams({
    role
}).toString(),{
      method:'GET',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      }
     ,
      credentials:"include"
      
    
    })

  export default persons;