import express from 'express'
import router from '../src/routes/notesRoute.js'
import { ConnectDB } from '../config/db.js'
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';

dotenv.config();

const app = express()
const port = process.env.PORT || 5001

// MiddleWare
app.use(express.json())
app.use(rateLimiter)
app.use('/api/notes', router)

ConnectDB().then(() => {
  app.listen(port, () => {
    console.log(`App listening on port ${port}`)
  })
})

