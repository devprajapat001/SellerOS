import { Module, Global } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

export const DRIZZLE_INSTANCE = 'DRIZZLE_INSTANCE';

@Global()
@Module({
  providers: [
    {
      provide: DRIZZLE_INSTANCE,
      useFactory: () => {
        const pool = new Pool({
          connectionString: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/selleros',
        });
        return drizzle(pool, { schema });
      },
    },
  ],
  exports: [DRIZZLE_INSTANCE],
})
export class DatabaseModule {}
