const express= require('express');
const app = express();
const http = require('http');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors')
const { testcheck } = require('./routes/testroute');

dotenv.config();
app.use(express.json());
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}))


mongoose.connect(`${process.env.MONGODB_URI}/mydatabase`)
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log("Failed to connect to MongoDB", err);
})

const server =  http.createServer(app);

app.use('/api/v2/', testcheck)

server.listen(process.env.PORT, ()=>{
    console.log('server is running at port 3000')
})

