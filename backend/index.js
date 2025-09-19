const express = require('express')
const app = express()
const mysql = require('mysql')
const dotenv = require('dotenv').config()
const cors = require('cors')
const port = 5000;
app.use(cors())
app.use(express.json())
const conn = require('./config')
conn.connect((err) => {
    if(err) return err.message
    console.log('connected')
})
const authroute = require('./routes/authroutes')
app.use('/api/auth',authroute);

app.listen(port, () => {
    console.log('listening')
})