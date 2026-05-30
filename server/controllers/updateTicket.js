import { db as conn } from '../db/index.js';
export const updateTicket = async(req, res) => {

   
    const {
        status,
        ticketnum,
        priority,
        category,
        assignedto,
        description,
        title
    } =  req.body;


  
    const result = 
    await conn.query(`UPDATE tickets SET "status"=$1 "ticketnum"=$2, "priority"=$3, "category"=$4, "assignedto"=$5, "description"=$6, 
        "title"=$7) 
        VALUES($1,$2,$3,$4,$5,$6,$7)`, 
        [ status,
        ticketnum,
        priority,
        category,
        assignedto,
        description,
        title]);
      
    console.log("CREATED Ticket:" + result)  
    console.log("CREATED WITH ID:" + result.oid)  
    
    if(!result.rows[0])
        res.status('403').send('Ticket Updated')

    else res.status('201').send('Ticket Updated')

    
}