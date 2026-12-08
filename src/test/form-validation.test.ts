import { describe, it, expect } from "vitest";
import { validateCV, MAX_CV_BYTES, validEmail } from "@/lib/form-validation";
describe("Application rules", () => {
  it("accepts the requested PDF, DOC and DOCX formats", () => {
    for (const name of ["resume.pdf", "resume.doc", "resume.docx"])
      expect(validateCV({ name, size: 100 })).toBeNull();
    expect(validateCV({ name: "resume.exe", size: 100 })).toBe("Choose a PDF, DOC or DOCX file.");
  });
  it("limits a CV to 5 MB", () => {
    expect(MAX_CV_BYTES).toBe(5242880);
    expect(validateCV({ name: "cv.pdf", size: 5242880 })).toBeNull();
    expect(validateCV({ name: "cv.pdf", size: 5242881 })).toBe("Your CV must be 5 MB or smaller.");
  });
  it("requires a CV", () => {
    expect(validateCV(null)).toBe("Please attach your CV.");
  });
  it("rejects invalid email input", () => {
    expect(validEmail("alex@example.com")).toBe(true);
    expect(validEmail("not-an-email")).toBe(false);
  });
});
