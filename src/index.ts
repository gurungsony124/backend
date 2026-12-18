import express from 'express'
import { errorHandler } from './middleware/errorHandler.js';
import convertRoutes from './routes/convert.routes.js'
export const app = express();
app.use(express.json())

app.get('/',(req,res) => {
  res.send("Hello")
})
app.use('/api/convert', convertRoutes)
app.use(errorHandler)


