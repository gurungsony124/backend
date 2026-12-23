import type { NextFunction, Request, Response } from 'express'
import { markdownToHtml } from '../services/markdown.services.js'
import { htmlToPdf } from '../services/pdf.services.js'
import { AppError } from '../utils/appError.js'
import { compressedPdf } from '../services/compress.services.js'
import { db } from '../prisma/db.js'


export const convertMarkdown = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {  
    let markdownText: unknown
    let filename = 'untitled.md'

    if (req.file) {
      markdownText = req.file.buffer.toString('utf-8')
      filename = req.file.originalname
    } else {
      markdownText = req.body?.markdown
    }

    if (typeof markdownText !== 'string' || markdownText.trim() === '') {
      throw new AppError('markdown is required and must be a non-empty string', 400)
    }

    const html = markdownToHtml(markdownText)
    const pdfBuffer = await htmlToPdf(html)
    const result = await compressedPdf(pdfBuffer)
    await  db.orm.public.Conversion.create({
      filename,
      original_size:Buffer.byteLength(markdownText),
      pdf_size:result.pdfSize,
      compressed_ratio:result.compressedRatio,
      compressed_size: result.compressedSize,
      status:"completed",
    })
    
    const baseName = filename.replace(/\.(md|markdown)$/i, '').replace(/[^\w.-]/g, '_')
    const pdfName = `${baseName || 'converted'}.pdf`

   res.setHeader('Content-Type', 'application/pdf')
   res.setHeader('Content-Disposition', `attachment; filename="${pdfName}"`)
   res.setHeader('X-Original-Size', String(Buffer.byteLength(markdownText)))
   res.setHeader('X-Pdf-Size', String(result.pdfSize))
   res.setHeader('X-Compressed-Size', String(result.compressedSize))
   res.setHeader('X-Compression-Ratio', String(result.compressedRatio))
   res.status(200).send(result.buffer)
  } catch (err) {
    next(err)
  }


}
