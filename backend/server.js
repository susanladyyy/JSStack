require('dotenv').config()
const express=require('express')
const cors=require('cors')
const {Pool}=require('pg')

const app=express()
app.use(cors())
app.use(express.json()) // allows express to read incoming JSON payloads

// database connection pool
const pool=new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
})

// fetch all devices
app.get('/api/devices', async(req,res)=>{
    try {
        const result=await pool.query('SELECT * FROM devices ORDER BY price DESC')
        res.json(result.rows)
    } catch (error) {
        console.error(error.message)
        res.status(500).json({error: 'Server Error'})
    }
})

// submit a pre-order waitlist
app.post('/api/waitlist', async(req,res) => {
    try {
        const {email,device_id}=req.body
        const newEntry=await pool.query(
            'INSERT INTO waitlist (email,device_id) VALUES ($1,$2) RETURNING *',
            [email,device_id]
        )
        res.status(201).json({success:true,data:newEntry.rows[0]})
    } catch (error) {
        console.error(error.message)
        // 23505 is the postgres sql error code for a unique violation
        if (error.code=='23505') {
            return res.status(400).json({error: 'This email is already on the wailist.'})
        }
        res.status(500).json({error: 'Server Error'})
    }
})

// start the server
const PORT=process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Samsung API running on http://localhost:${PORT}`)
})