'use server'

import pool, { withRetry } from '@/lib/db';

export async function saveUser(formData: FormData) {
  const username = formData.get('username') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const company = formData.get('company') as string;

  if (!username || !email || !phone || !company) {
    return { success: false, message: 'All fields are required' };
  }

  // Check if database is configured
  if (!pool) {
    console.warn('Database not configured. User data not persisted:', { username, email, phone, company });
    // Return success anyway for development/demo purposes
    return { success: true, message: 'Demo mode: Data not persisted' };
  }

  try {
    // Use retry mechanism for transient failures
    return await withRetry(async () => {
      const client = await pool!.connect();
      try {
        // Ensure table exists
        await client.query(`
          CREATE TABLE IF NOT EXISTS visitors (
            id SERIAL PRIMARY KEY,
            username TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            company TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Insert user
        await client.query(
          'INSERT INTO visitors (username, email, phone, company) VALUES ($1, $2, $3, $4)',
          [username, email, phone, company]
        );

        return { success: true };
      } finally {
        client.release();
      }
    }, { maxRetries: 3, delayMs: 1000 });
  } catch (error: any) {
    console.error('Error saving to database after retries:', error);

    // Provide more specific error messages
    if (error.code === 'ETIMEDOUT') {
      return { success: false, message: 'Database connection timeout. Please try again later.' };
    } else if (error.code === 'ECONNREFUSED') {
      return { success: false, message: 'Unable to connect to database.' };
    }

    return { success: false, message: 'Failed to save data' };
  }
}
