import type{ Request, Response} from 'express'
import { db } from "../prisma/db.js";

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
   const deleteConversion =await db.orm.public.Conversion
     .where({id})
     .deleteFirst()
   if(!deleteConversion){
     return res.status(400).json({
      message:"Conversion Data is not found to delete"
    })
  }
  return res.status(200).json({
    message:"Deleted Successfully"
  })
}
