import path from "node:path";
import { promisify } from "node:util";
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { execFile } from 'node:child_process'
const execFileAsync = promisify(execFile)
export interface CompressionResult {
  buffer:Buffer
  pdfSize: number
  compressedSize: number
  compressedRatio:number
  compressed: boolean
}
export const compressedPdf = async(pdf:Buffer):Promise<CompressionResult> => {
  const pdfSize = pdf.length
  const dir = await mkdtemp(path.join(tmpdir(), 'pdf-'))
  const inPath = path.join(dir, 'in.pdf')
  const outPath = path.join(dir, 'out.pdf')
  try{
    await writeFile(inPath, pdf)
    const timeoutMs = Number(process.env.COMPRESSION_TIMEOUT_MS) || 60_000
    await execFileAsync(
      'gs',
  [
    '-sDEVICE=pdfwrite',
    '-dCompatibilityLevel=1.4',
    '-dPDFSETTINGS=/ebook',
    '-dNOPAUSE',
    '-dQUIET',
    '-dBATCH',
    `-sOutputFile=${outPath}`,
    inPath,
  ],
  { timeout: timeoutMs }    )
    const output = await readFile(outPath)
     console.log('gs output size:', output.length, 'original:', pdfSize)
    if(output.length < pdfSize){
      return{
        buffer: output,
        pdfSize,
        compressedSize:output.length,
        compressedRatio: Number((((pdfSize - output.length) / pdfSize) * 100).toFixed(2)),        compressed: true,
      }
    }
    return {buffer: pdf, pdfSize, compressedSize: pdfSize, compressedRatio:0, compressed: false}
  }
 catch (err) {
    console.error('Compression failed, returning original PDF:', err)
    return { buffer: pdf, pdfSize, compressedSize: pdfSize, compressedRatio: 0, compressed: false }
  }
  finally{
    await rm(dir, {recursive:true, force:true})
  }
}
