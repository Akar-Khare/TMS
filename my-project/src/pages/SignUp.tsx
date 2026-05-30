import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import signUp from "../api/signUp";
// import { useAuthStore } from "../store/authStore";
import type { Role } from "../types";
import { Toaster,toast } from "react-hot-toast";


// interface LoginResponse {
//   user: User;
//   token: string;
// }

export default function SignUp() {
  const navigate = useNavigate();
  // const setUser = useAuthStore((state) => state.setUser);
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [cpassword, setCpassword] = useState<string>("");
  const [selectedRole, setRole] = useState<Role>("user");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<{message:string, iserror:boolean}>({message:"", iserror:true});
  
  useEffect(()=>{

    !error?.iserror && navigate("/");

    error?.message && toast.error(error.message)
  }
    ,[error])

  var timer:any =null;

   const handleThrottle=()=>{
    clearTimeout(timer);

    timer = setTimeout(()=>handleSignUp(), 1000);

   }

  const validateEmail = (value:string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleSignUp = async () => {

    if(!validateEmail(email)){
      setError({
        message:"Email not valid",
        iserror:true
      })
      return;
    }

    if(username == ""){
      setError({
        message:"Username cannot be empty",
        iserror:true
      })
      return;
    }
    if(username.length > 8){
      setError({
        message:"Username cannot be more than 8 character",
        iserror:true
      })
      return;
    }

    if(password === "" || cpassword === "" ){
      setError({
        message:"Passwords cannot be empty",
        iserror:true
      })
      return;
    }

    if(password !== cpassword){
      setError({
        message:"Passwords do not match",
        iserror:true
      })
      return;
    }

  
      signUp(email,password,username,selectedRole)
      .then((response)=>
         response.json()
    
  )
  .then((res) => setError(res))
  .catch((err)=> console.log(err))
  .finally(()=>setLoading(false))
  }

   
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <Toaster/>
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Login
        </h1>
        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          className="w-full border px-3 py-2 rounded mb-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full border px-3 py-2 rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full border px-3 py-2 rounded mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* CPassword */}
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border px-3 py-2 rounded mb-3"
          value={cpassword}
          onChange={(e) => setCpassword(e.target.value)}
        />
        <div className="text-center pb-2">
        <label className="px-2">
        <input 
          type="radio" 
          name="role" 
          value="user" 
          checked={selectedRole=== 'user'} 
          onChange={()=>setRole('user')} 
        /> User
      </label>
     <label className="px-2">
        <input 
          type="radio" 
          name="role" 
          value="developer" 
          checked={selectedRole=== 'developer'} 
          onChange={()=>setRole('developer')} 
        /> Developer
      </label>
      <label className="px-2">
        <input 
          type="radio" 
          name="role" 
          value="reviewer" 
          checked={selectedRole=== 'reviewer'} 
          onChange={()=>setRole('reviewer')} 
        /> Reviewer
      </label>
    </div>
    
        {/* Button */}
        <button
          onClick={handleThrottle}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>

        <div className="text-center"><p onClick={()=> navigate("login")} style={{cursor: 'pointer'}} className ='hover:text-blue-400 font-medium italic '>I already have an account</p></div>

        {/* <div className="text-center"><p className ={error?.iserror ?'text-red-800' :'text-emerald-700'}>{error?.message}</p></div> */}
      </div>
    </div>
  );
}