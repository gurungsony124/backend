import type{ Request, Response} from 'express'
import { db } from "../prisma/db.js";
import { readFile, unlink } from 'node:fs/promises';
// get all the conversion History
export async function getConversion(req:Request, res:Response){
 const conversion =await db.orm.public.Conversion.all();
  res.json(conversion)
}

//get conversionhistoryBy Id
export  async function getConversionById(req:Request<{id:string}>, res:Response){
    const {id} = req.params
    const conversionId = await db.orm.public.Conversion
       .where({id})
       .first()
     if(!conversionId){
        return res.status(400).json({
         message:"Conversion Not Found"
       })
      } 
    return res.status(200).json(conversionId)
}

//delete conversionhistoryByIdb
export async function deleteConversionById(req:Request<{id:string}>, res:Response){
   const {id} = req.params
  const conversion = await db.orm.public.Conversion.where({id}).first();
      if(!conversion){
        return res.status(400).json({
        message:"Conversion data not found"
      })}

//Delete the actual pdf file
  await unlink(conversion.pdfPath)
  await db.orm.public.Conversion
     .where({id})
     .deleteFirst()
 
  return res.status(200).json({
    message:"PDF and conversion deleted successfully"
  })
}

export  async function downloadPdfConversion(req:Request<{id:string}>, res:Response){
    const {id} = req.params
    const conversionPdf = await db.orm.public.Conversion
       .where({id})
       .first()
     if(!conversionPdf){
        return res.status(400).json({
         message:"Conversion Not Found"
       })
      }
  const pdfBuffer = await readFile(conversionPdf.pdfPath)
  res.setHeader('Content-Type', 'application/pdf')
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="${conversionPdf.filename.replace(/\.(md|markdown)$/i, '')}.pdf"`
  )
   res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Content-Length', pdfBuffer.length)
  return res.status(200).send(pdfBuffer)
    
}
export async function deleteAll(req:Request,res:Response) {
  await db.orm.public.Conversion.where({}).deleteAll()
  return res.status(200).json({
    message:"All records deleted successfully"
  })

}
  


