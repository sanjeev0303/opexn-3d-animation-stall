import { Pool } from 'pg';
import "dotenv/config"

const connectionString = process.env.DATABASE_URL

// Only create pool if DATABASE_URL is configured
const pool = connectionString ? new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false // Allow self-signed certificates
  },
  connectionTimeoutMillis: 30000, // Increased to 30 seconds timeout
  idleTimeoutMillis: 60000, // Increased to 60 seconds idle timeout
  max: 10, // Maximum pool size
  allowExitOnIdle: true,
}) : null;

// Retry utility for transient failures
export async function withRetry<T>(
  fn: () => Promise<T>,
  options: { maxRetries?: number; delayMs?: number; backoffMultiplier?: number } = {}
): Promise<T> {
  const { maxRetries = 3, delayMs = 1000, backoffMultiplier = 2 } = options;

  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;

      // Only retry on transient/connection errors
      const isTransient = ['ETIMEDOUT', 'ECONNREFUSED', 'ECONNRESET', 'EPIPE', '57P01'].includes(error.code);

      if (!isTransient || attempt === maxRetries) {
        throw error;
      }

      const delay = delayMs * Math.pow(backoffMultiplier, attempt - 1);
      console.log(`Database connection attempt ${attempt} failed. Retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

export default pool;
