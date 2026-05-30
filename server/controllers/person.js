import { db as conn } from '../db/index.js';
    
export const person = async(req, res) => {

    const role = req.query.role;
     console.log(req.params.role);
    const result = 
    await conn.query('select username from users where role = $1', [role]);
    console.log("role users = "+result.rows[0]);
    
    if(result.rows[0])
        res.status(200).send({data: result.rows})
    else 
        res.status(500).send({data: "error"})
}   