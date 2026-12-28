import express from 'express'
import cors from 'cors'
import { errorHandler } from './middleware/errorHandler.js';
import convertRoutes from './routes/convert.routes.js'
import { deleteAll, getConversion, getConversionById } from './controller/conversion-history.controller.js';
import { deleteConversionById } from './controller/conversion-history.controller.js';
import { downloadPdfConversion } from './controller/conversion-history.controller.js';
export const app = express();
app.use(express.json())
app.use(
  cors({
   origin: 'http://localhost:5173',
  })
)


app.use('/api/convert', convertRoutes)

app.use('/api/conversion', getConversion)
app.use('/api/conversionsById/:id', getConversionById)
app.delete('/api/conversion-delete/:id', deleteConversionById)
app.use('/api/conversion-download/:id',downloadPdfConversion)
app.delete('/api/conversion-delete', deleteAll)

app.use(errorHandler)
