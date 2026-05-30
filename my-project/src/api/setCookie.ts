const setCookie = (email: string,password:string)=> // already login or not
    fetch('http://localhost:5000/auth/login',{
      method:'POST',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      },
      body:JSON.stringify({
        email,password
      }),
      credentials:"include"
    
    })

  export default setCookie;