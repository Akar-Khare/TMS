import { db as conn } from '../db/index.js';
export const changeStatus = async(req, res) => {

    const newStatus = req.body.status;
    const ticketnum = req.body.ticketnum;  

    await conn.query(`UPDATE tickets SET status = $1 where ticketnum = $2`
        , [newStatus, ticketnum])
    res.send("Status updated");



}