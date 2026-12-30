import puppeteer from "puppeteer"

const wrapHtml = (body:string):string => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; line-height: 1.6; color: #222; }
      h1, h2, h3 { margin-top: 1.2em; }
      table { border-collapse: collapse; width: 100%; margin: 1em 0; }
      th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
      th { background: #f2f2f2; }
      pre { background: #f6f8fa; padding: 12px; border-radius: 4px; overflow-x: auto; }
      code { font-family: monospace; background: #f6f8fa; padding: 2px 4px; }
      pre code { padding: 0; }
      img { max-width: 100%; }
    </style>
  </head>
  <body>${body}</body>
</html>` 

export const htmlToPdf = async(html:string):Promise<Buffer> => {
  const browser = await puppeteer.launch({headless:true,
     args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
   try {
    const page = await browser.newPage()
    await page.setJavaScriptEnabled(false) // security: no scripts run
    await page.setContent(wrapHtml(html), { waitUntil: 'load' })

    const pdf = await page.pdf({
      format: 'A4',
      margin: { top: '20mm', right: '15mm', bottom: '20mm', left: '15mm' },
      printBackground: true,
    })

    return Buffer.from(pdf)
  } finally {
    await browser.close()
  }
}
