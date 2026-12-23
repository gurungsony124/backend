import { defineContract, now, postgres18, postgresDriver } from '@prisma/orm-postgres/contract-builder';

export const contract = defineContract({ requiredCapabilities: [...postgres18, ...postgresDriver] }, ({ field, model, rel, gen, type }) => {
  const Conversion= model('Conversion', {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      filename: field.column(type.String()),
      original_size: field.column(type.Int()),
      pdf_size: field.column(type.Int()),
      compressed_size:field.column(type.Int()),
      compressed_ratio: field.column(type.Float()),
      status:field.column(type.String()),
      pdfPath:field.column(type.String()),
      created_at:  field.column(type.DateTime()).default(now()).onCreate(gen.now()),
    },
  }); 
  return {
    models:{
      Conversion,
    }
  }
});
