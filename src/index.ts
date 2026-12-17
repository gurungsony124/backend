import express from 'express'
import { convertMarkdown } from './controller/convert.controller.js';
import { errorHandler } from './middleware/errorHandler.js';
export const app = express();
app.use(express.json())

app.get('/',(req,res) => {
  res.send("Hello")
})
app.post('/api/convert', convertMarkdown)
app.use(errorHandler)


