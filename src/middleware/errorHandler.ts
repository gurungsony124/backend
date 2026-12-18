// run in between code like error handling
import type { NextFunction, Request, Response } from 'express'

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

  res.status(statusCode).json({
    message: statusCode === 500 ? 'Internal server error' : err.message,
  })
}
