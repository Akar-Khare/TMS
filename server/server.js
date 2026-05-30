const express = require('express')
const { Server } = require('socket.io')
const app = express()
const port = 5000
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const cors = require('cors')
const {isAuthenticated} = require('./middleware/isAuthenticated')
const {tickets} = require('./controllers/tickets')
const {createTicket} = require('./controllers/createTicket')
const {updateTicket} = require('./controllers/updateTicket')
const {user} = require('./controllers/user')
const {person} = require('./controllers/person')
const {login, signUp} = require('./auth');
const { logOut } = require('./controllers/logOut');
const { getComment } = require('./controllers/getComment');
const { addComment } = require('./controllers/addComment');
const { changeStatus } = require('./controllers/changeStatus');
const router = express.Router();

require('dotenv').config();
app.use(router)
router.use(cookieParser());
router.use(bodyParser.json());
router.use(bodyParser.urlencoded({ extended: false }));

router.use(cors({
  origin: ['http://localhost:5173'],
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  optionsSuccessStatus:200
  
  
  }));
router.use(express.json())


router.get('/',isAuthenticated, user)
router.get('/tickets',isAuthenticated, tickets);
router.get('/tickets/:id',isAuthenticated, tickets);
router.post('/tickets',isAuthenticated, createTicket);
router.put('/tickets/:id',isAuthenticated, updateTicket);
router.put('/changeStatus',isAuthenticated, changeStatus);
router.post('/auth/login', login )
router.post('/auth/signup', signUp )
router.get('/logout',logOut)
router.get('/getComment/:id',getComment)
router.post('/addComment',addComment)
router.get('/person',isAuthenticated,person)

// const expressServer = app.listen(port, () => {
//   console.log(`Example router listening on port ${port}`)
// })

// const io = new Server(expressServer,{
//   cors: {
//     origin: "http://localhost:5173"
//   }
// })


// io.on('connection', (socket) => {
//   console.log('a user connected');
// });