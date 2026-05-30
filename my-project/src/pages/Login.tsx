import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api/client";
import { useAuthStore } from "../store/authStore";
import { Toaster,toast } from "react-hot-toast";
import setCookie from "../api/setCookie";




export default function Login() {
  const navigate = useNavigate();
  
  const [error, setError] = useState<{message:string, iserror:boolean}>({message:"", iserror:true});
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  
    // 
  const { isAuthChecked,setAuthChecked,setUser }  = useAuthStore();
  // const token = useAuthStore((state) => state.token);

 function alreadyLoggedIn() :void{
    
    client()
    .then((response)=> {
      
      if(response.status === 200)
        return  response.json()  
      else throw new Error("Login to continue")
    }
  ).then((res)=>{
    
    setUser(res)
    console.log("ALREADY LOGGED IN")
    console.log(res)
    navigate("/") 
    setAuthChecked(); 
    
    
  })
  .catch((error) => {     
    setUser({name:null, role:null});
    console.error("Error:", error);
    
  })
    
  }
  
  useEffect(()=>{
  alreadyLoggedIn();
  },[isAuthChecked]);

  useEffect(()=>{

    error?.message && (error?.iserror  ? toast.error(error.message) :toast.success(error.message) )
  
  },[error]);
  
  
  
  
  
  var timer:any =null;

   const handleThrottle=()=>{
    clearTimeout(timer);

    timer = setTimeout(()=>handleLogin(), 1000);

   }

  const handleLogin = async () => {

    if(email === "" || password ==="")
        return;
    try {
      setLoading(true);
      setError({message:"", iserror:true});

    setCookie(email,password )
    .then((response)=> {
      // if(response.status === 200)
        return response.json()
      // else throw new Error("Failed to Login")
    }
   )
    .then((res)=>{
      setError(res)
        // setUser(res);  
        
    })
      .then(()=> setTimeout(()=>alreadyLoggedIn(),1000)) ;
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");

} finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <Toaster/>
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Login
        </h1>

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

        {/* Error
        {error.isE && (
          <p className="text-red-500 text-sm mb-2">{error}</p>
        )} */}

        {/* Button */}
        <button
          onClick={handleThrottle}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <div className="text-center"><p onClick={()=> navigate("/signUp")} style={{cursor: 'pointer'}} className ='hover:text-blue-400 font-medium italic '>Need to Sign Up?</p></div>
        {/* <div className="text-center"><p className ={error?.iserror ?'text-red-800' :'text-emerald-700'}>{error?.message}</p></div> */}
      </div>
    </div>
  );
}