import jwt from 'jsonwebtoken';

import { db } from '../db/index.js';

console.log(db)

export const login =async (req, res) => {
  
  try{
    const email = req.body.email;
    const secret = process.env.SECRET_KEY;
    const pass =  req.body.password ;
    // await pool.query('CREATE TABLE users(id SERIAL PRIMARY KEY, email VARCHAR(100), password VARCHAR(100))');

    const result = await db.query('select * from users where email = $1 and password = $2', [email, pass]);

    const role = result?.rows[0]?.role;
    console.log(role)

    if(!role){
       throw new Error('Yeah... Sorry');
    }
    else{
      const username =  result?.rows[0]?.username;
      
      const token = jwt.sign({role,username}, secret);
      // console.log(result.rows[0])
      
      res.cookie('jwt', token,{
        
        expires: new Date(Date.now()+86400000),
        httpOnly: true,
        secure:true,
        sameSite:'none'
        
      });
      
      res.status(200).json({message: "User login successful",  iserror: false}) ;
    }
      
 }catch(err){
  console.log(err)
   res.status(500).json({message: "Failed to Login",  iserror: true}) ;
 }

}

export const signUp =async (req, res) => {
    
    const secret = process.env.SECRET_KEY;
  
  try{
    const email = req.body.email;
    const pass =  req.body.password;
    const username =  req.body.username;
    const role =  req.body.role;
    // await pool.query('CREATE TABLE users(id SERIAL PRIMARY KEY, email VARCHAR(100), password VARCHAR(100))');
    const checkExistingUser = await db.query('Select email from users where username = $1 and email = $2', [username,email]);
    if(checkExistingUser.rows[0])
      res.status(501).json({message: "Email or Username already exists", iserror: true}) ;
    
    else{
    const result = await db.query('INSERT INTO users("email", "password", "username", "role") values($1 ,$2, $3, $4) RETURNING username', [email, pass,username,role]);
    
    console.log(result.rows[0])
    // const username = result.rows[0].exists ?? result.rows[0].email ;

    const token = jwt.sign({role, username}, secret);
    
    res.cookie('jwt', token,{

       expires: new Date(Date.now()+86400000),
       httpOnly: true,
       secure:true,
       sameSite:'none'
      
     });

      res.status(201).json({message: "User Signed Up",  iserror: false}) ;
    // res.send({user: userCreated})
    }
 }catch(err){
  console.log(err)
  res.status(500).json({message: "Error",iserror: true}) ;
 }

}

