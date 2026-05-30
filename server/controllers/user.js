import { db as conn } from '../db/index.js';
export const user = async(req, res) => {

    const result = await conn.query('select username,role from users where username = $1', [req.username]);
    console.log("name = "+result.rows[0].username, " role = " +result.rows[0].username);

    res.status(200).send({name: result.rows[0].username, role:result.rows[0].role})
}