import { runMigrations } from './index';

async function migrate() {
    try {
        await runMigrations();
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrate();
