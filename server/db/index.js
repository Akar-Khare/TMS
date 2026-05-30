import {Pool} from 'pg';

   const pool = 
     new Pool({
    host:'localhost',
    port:5432,
    user:'postgres',
    password:'akarkhare02',
    database:'db'
});
pool.connect().then(()=>console.log("connected to DB"));


export const db = pool;
  


