import jwttoken from 'jsonwebtoken';



export const isAuthenticated = (

    async (req, res, next) => {
        //console.log("Cookies was "+JSON.stringify(req.cookies)+"ended");
        const { jwt } = req.cookies;
      
      
        console.log("PATH :"+ (req.route.path));

        console.log("jwtoken :"+ jwt);
        if(!jwt){  
           
            return res.status(401).json({error:"Unauthorized"});
        }
        else{
        const userData = jwttoken.verify(jwt, process.env.SECRET_KEY);
        // req.role = userData.role;
        // req.id = userData.id;
        req.email = userData.email;
        req.role = userData.role;
        req.username = userData.username;
        console.log("User Verified");
        }//console.log("UserId: "+req.user);
        

        next();

        
})
