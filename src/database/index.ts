import { Pool } from 'pg';
import * as fs from 'fs';
import * as path from 'path';

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.POSTGRES_DB || 'mvc_estudo',
    user: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'postgres',
});

export async function runMigrations() {
    try {
        const migrationsPath = path.join(__dirname, 'migrations');
        const files = fs.readdirSync(migrationsPath).sort();

        console.log('🔄 Running migrations...');

        for (const file of files) {
            if (file.endsWith('.sql')) {
                console.log(`  ➡️  Running ${file}...`);
                const sql = fs.readFileSync(path.join(migrationsPath, file), 'utf8');
                await pool.query(sql);
                console.log(`  ✅ ${file} completed`);
            }
        }

        console.log('✅ All migrations completed successfully!');
    } catch (error) {
        console.error('❌ Migration error:', error);
        throw error;
    }
}

export { pool };
