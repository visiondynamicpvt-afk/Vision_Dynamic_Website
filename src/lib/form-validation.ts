export const MAX_CV_BYTES = 5 * 1024 * 1024;
export function validateCV(file: { name: string; size: number } | null): string | null {
  if (!file) return "Please attach your CV.";
  if (!/\.(pdf|doc|docx)$/i.test(file.name)) return "Choose a PDF, DOC or DOCX file.";
  if (file.size > MAX_CV_BYTES) return "Your CV must be 5 MB or smaller.";
  return null;
}
export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
