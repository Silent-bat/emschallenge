import fs from 'fs';
import path from 'path';

export async function saveUploadedFile(
  file: File,
  type: 'photo' | 'document',
  employeeId: number
): Promise<string> {
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', type === 'photo' ? 'photos' : 'documents');
  
  // Ensure directory exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Generate unique filename
  const timestamp = Date.now();
  const extension = file.name.split('.').pop();
  const filename = `employee_${employeeId}_${timestamp}.${extension}`;
  const filepath = path.join(uploadDir, filename);

  // Write file
  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(filepath, buffer);

  // Return relative path for database
  return `/uploads/${type === 'photo' ? 'photos' : 'documents'}/${filename}`;
}

export function deleteUploadedFile(filepath: string): void {
  if (filepath) {
    const fullPath = path.join(process.cwd(), 'public', filepath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }
}
