import { db as conn } from '../db/index.js';
export const createTicket = async(req, res) => {

    if(req.role !== 'user')
        res.status('401').send('Not Authorized to create ticket');

    else{
       
        const {     
            
            priority,
            category,
            assignedto,
            description,
            title
        } =  req.body;
        const status = "open";
        
        const lastTicketNum =  await conn.query('select max(ticketnum) as ticketnum from tickets');
        console.log(status,
                String(Number(lastTicketNum.rows[0].ticketnum)+1),
                priority,
                category,
                assignedto,
                description,
                title)

        const result = 
        await conn.query(
            `INSERT INTO tickets("status","ticketnum", "priority", "category", "assignedto", "description", "title","createdby") 
            VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING ticketnum`, 
            [ status,
                String(Number(lastTicketNum.rows[0].ticketnum)+1),
                priority,
                category,
                assignedto,
                description,
                title,req.username]);
                
                console.log("CREATED Ticket:" + result)  
                console.log("CREATED WITH TICKETNUM:" + result.rows[0])  
                
                if(!result.rows[0])
                    res.status('403').send('Could not create ticket')
                
                else res.status(201).send('Ticket Created')
               
            }
        }
            
            