// run in between code like error handling
import type { NextFunction, Request, Response } from 'express'
import multer from 'multer'

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if(res.headersSent){
    console.error('Error after response was sent:', err)
    return(next(err))
  }
  const statusCode = err.statusCode ?? err.status ?? 500

  if (statusCode === 500) {
    console.error(err) // log it for yourself
  }
if (err instanceof multer.MulterError) {
  const message =
    err.code === 'LIMIT_FILE_SIZE' ? 'File too large (max 1 MB)' : err.message
  return res.status(400).json({ message })
}
  
  res.status(statusCode).json({
    message: statusCode === 500 ? 'Internal server error' : err.message,
  })
}
