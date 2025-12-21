import express from 'express'
import router from '../src/routes/notesRoute.js'
import { ConnectDB } from '../config/db.js'
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
import cors from 'cors';

dotenv.config();

const app = express()
const port = process.env.PORT || 3000

// MiddleWare
app.use(cors({
  origin:'*',
  methods:["GET","POST","DELETE","PATCH","OPTIONS"],
  credentials:true
}))
app.use(express.json())
app.use(rateLimiter)
app.use('/api/notes', router)

ConnectDB().then(() => {
  app.listen(port, () => {
    console.log(`App listening on port ${port}`)
  })
})

