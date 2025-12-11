import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

async function createDatabase() {
  // Extract database name from DATABASE_URL
  const dbUrl = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/movie_context_provider';
  const dbMatch = dbUrl.match(/\/([^\/\?]+)(\?|$)/);
  const dbName = dbMatch ? dbMatch[1] : 'movie_context_provider';
  
  // Connect to default postgres database to create new database
  const adminPool = new Pool({
    connectionString: dbUrl.replace(/\/[^\/\?]+(\?|$)/, '/postgres$1'),
  });

  try {
    // Check if database exists
    const result = await adminPool.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [dbName]
    );

    if (result.rows.length > 0) {
      console.log(`✅ Database "${dbName}" already exists`);
    } else {
      // Create database
      await adminPool.query(`CREATE DATABASE ${dbName}`);
      console.log(`✅ Database "${dbName}" created successfully`);
    }
  } catch (error: any) {
    if (error.code === '42P04') {
      console.log(`✅ Database "${dbName}" already exists`);
    } else {
      console.error('❌ Error creating database:', error.message);
      throw error;
    }
  } finally {
    await adminPool.end();
  }
}

createDatabase();

