import express from 'express'
import router from './src/routes/notesRoute.js'
import { ConnectDB } from './config/db.js'
import dotenv from 'dotenv';
import rateLimiter from './src/middleware/rateLimiter.js';
import cors from 'cors';

dotenv.config();
// const express = require('express')
const app = express()
const port = process.env.PORT || 5000

// MiddleWare
app.use(cors({
  origin: true
}))
app.use(express.json())
app.use(rateLimiter)
app.use('/api/notes', router)
// module.exports = app;
if (process.env.NODE_ENV !== 'production') {
  ConnectDB().then(() => {
    app.listen(port, () => {
      console.log(`App listening on port ${port}`)
    })
  })
}

