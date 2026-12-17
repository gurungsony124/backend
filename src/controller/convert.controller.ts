import { markdownToHtml } from "../services/markdown.services.js"
import { AppError } from "../utils/appError.js"
import {Request, Response} from 'express'
export const convertMarkdown = (req:Request, res:Response) => {
  const markdownText = req.body?.markdown
 if (typeof markdownText !== 'string' || markdownText.trim() === '') {
    throw new AppError('markdown is required and must be a non-empty string', 400)
  }
  const html = markdownToHtml(markdownText)
  res.status(200).json({
    message: 'converted',
    html
      })
}
