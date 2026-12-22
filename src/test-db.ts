import { db } from "./prisma/db.js"

async function main(){
 const conversion = await db.orm.public.Conversion.createAll([
  {
    filename:"notes.md",
    original_size:1000,
    pdf_size:5000,
    compressed_size:40,
    compressed_ratio:30,
    status:"completed",
  },
  {
    filename:"tests.md",
    original_size:2000,
    pdf_size:35000,
    compressed_size:50,
    compressed_ratio:80,
    status:"approved",
  },
  {
    filename:"first.md",
    original_size:2000,
    pdf_size:35000,
    compressed_size:50,
    compressed_ratio:80,
    status:"pending",
  },
 ]);
  const readConversion = await db.orm.public.Conversion
    .where({filename:"tests.md"})
   .all()

  console.log(readConversion) 

 }
main()

