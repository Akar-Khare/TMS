import type { Role } from "../types";

const signUp = (email: string,password:string, username:string, selectedRole: Role)=> 
    fetch('http://localhost:5000/auth/signup',{
      method:'POST',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      },
      body:JSON.stringify({
        email,password, username, role:selectedRole
      }),
      // credentials:"include"
    
    })

  export default signUp;