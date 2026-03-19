import pkg from "pg";
const { Pool } = pkg;
import { config } from "dotenv";

config();

const database = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    ssl: {
        rejectUnauthorized: false
    }
});

database.on('connect', () => {
    console.log('✅ Connected to the database successfully!');
});

database.on('error', (err) => {
    console.error('❌ Database connection failed:', err.message);
});

export default database;