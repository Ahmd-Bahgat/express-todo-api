import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './src/config/db.js'
import router  from './src/routes/taskRouter.js'
dotenv.config()

const app = express()
const port = process.env.PORT || 3000
connectDB()

app.use(express.json())
app.use('/',router)



app.listen(port,() => {
    console.log(`server running on 0.0.0.0:${port}`)
})
