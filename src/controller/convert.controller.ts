import { markdownToHtml } from "../services/markdown.services.js"
import { htmlToPdf } from "../services/pdf.services.js"
import { AppError } from "../utils/appError.js"
import {Request, Response} from 'express'
export const convertMarkdown =async (req:Request, res:Response) => {
  const markdownText = req.body?.markdown
 if (typeof markdownText !== 'string' || markdownText.trim() === '') {
    throw new AppError('markdown is required and must be a non-empty string', 400)
  }
  const html = markdownToHtml(markdownText)
  const pdfBuffer = await htmlToPdf(html)

  res.setHeader('Content-Type', 'application/pdf')
  res.setHeader('Content-Disposition', 'attachment; filename="converted.pdf"')
  res.status(200).send(pdfBuffer)

  //     })
}
