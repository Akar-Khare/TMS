import { db as conn } from '../db/index.js';
    
export const getComment = async(req, res) => {

    const ticketnum = req.params.id;
 console.log("ticketnum = "+ticketnum);
    const result = 
    await conn.query('select comments from tickets where ticketnum = $1', [ticketnum]);
    console.log("comments = "+result.rows[0].comments);
    
    if(result.rows[0])
        res.status(200).send({data: result.rows[0].comments})
    else 
        res.status(500).send({data: "error"})
}   