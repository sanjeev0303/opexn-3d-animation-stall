'use server'

import fs from 'fs/promises';
import path from 'path';

export async function saveInquiryToCsv(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const company = formData.get('company') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !company || !message) {
    return { success: false, message: 'All fields are required' };
  }

  // Sanitize inputs to prevent CSV injection (basic)
  const sanitize = (str: string) => str.replace(/"/g, '""');

  const csvLine = `"${sanitize(name)}","${sanitize(email)}","${sanitize(company)}","${sanitize(message)}","${new Date().toISOString()}"\n`;
  const filePath = path.join(process.cwd(), 'inquiries.csv');

  try {
    // Check if file exists to add header
    try {
      await fs.access(filePath);
    } catch {
      const header = '"Name","Email","Company","Message","Date"\n';
      await fs.writeFile(filePath, header);
    }

    await fs.appendFile(filePath, csvLine);
    return { success: true };
  } catch (error) {
    console.error('Error saving to CSV:', error);
    return { success: false, message: 'Failed to save inquiry' };
  }
}
