import { db as conn } from '../db/index.js';
export const tickets = async(req, res) => {

  const search = req.query.search ?? "";
  const status = req.query.status;
  const ticketnum = req.query.id;
  console.log(ticketnum)  
  let query = 'select * from tickets where description ILIKE $1';
  let params = [`%${search}%`];
  let where = "";
  if(status  && status != "all"){
    where = ` and status = $2`;
    params.push(status);
  }
  else if(ticketnum){
      where = ` and ticketnum = $2`;
      params.push(ticketnum);
      
  }
  else if(req.role === 'user'){

    where = ` and createdby = $2`;
    params.push(req.username);
  }
  
  console.log(`${query}${where}`)
  let result = null;
  console.log("username = "+req.username)  
    
    result = await conn.query(`${query}${where}`,params);
    console.log("search:" + result.rows )  
    ticketnum ? res.send(result.rows[0]) : res.send(result.rows);
    
    // else{
    //   result = await conn.query('select * from tickets');
    //   console.log(result.rows)
    //   res.send(result.rows);
    // }

    // result.rows    .map((row)=>{return {...row, page, status, search};})

}

