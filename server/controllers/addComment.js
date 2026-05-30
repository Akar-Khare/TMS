import { db as conn } from '../db/index.js';
export const addComment = async(req, res) => {

  const comment = req.body.comment;
  const user = req.body.user;
  const id = req.body.id;

  console.log(user,comment,id);
//   const result = 
    await conn.query(`UPDATE tickets SET comments = COALESCE(comments, ARRAY[]::json[]) || $1::json where ticketnum = $2`, [JSON.stringify({comment,user}), id])
    res.send("Created comment");
    
    // else{
    //   result = await conn.query('select * from tickets');
    //   console.log(result.rows)
    //   res.send(result.rows);
    // }

    // result.rows    .map((row)=>{return {...row, page, status, search};})

}

