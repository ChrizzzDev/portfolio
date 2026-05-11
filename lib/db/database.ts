import * as schema from '@/lib/db/schema';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';

const client = createClient({ url: process.env.DB_FILE_NAME! });
export const db = drizzle(client, {
    schema
});