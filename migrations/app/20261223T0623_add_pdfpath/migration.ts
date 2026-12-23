#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/06f2c5256839c51037197cade673c75eca0695beba0f8e18a267c71acd9cd750/contract';
import endContract from '../../snapshots/06f2c5256839c51037197cade673c75eca0695beba0f8e18a267c71acd9cd750/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/9293038ebc3ec0b2741ab0e01e8424b1fa0cebc6a1bfdf668148775eb682d6f1/contract';
import startContract from '../../snapshots/9293038ebc3ec0b2741ab0e01e8424b1fa0cebc6a1bfdf668148775eb682d6f1/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Conversion',
        column: 'pdfPath',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
