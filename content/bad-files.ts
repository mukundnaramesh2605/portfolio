/** The 17 files in the RAG repo's sample_docs/bad_files, with the status and reason its loader returns. */
export const fileStatuses = {
  failed: { label: "Failed", tone: "fail" },
  locked: { label: "Locked", tone: "warn" },
  empty: { label: "Empty", tone: "soft" },
  scanned: { label: "Scanned", tone: "warn" },
  warning: { label: "Loaded with warning", tone: "warn" },
  loaded: { label: "Loaded cleanly", tone: "pass" },
} as const;

export type FileStatus = keyof typeof fileStatuses;
export type BadFile = { name: string; what: string; status: FileStatus; reason: string };

const locked = "Password protected. Enter the password to unlock it.";
const damaged = "File looks damaged. Re-save it and upload again.";

export const badFiles: readonly BadFile[] = [
  { name: "truncated.pdf", what: "PDF cut off partway", status: "failed", reason: damaged },
  { name: "corrupted.docx", what: "Corrupted Word file", status: "failed", reason: damaged },
  { name: "broken.json", what: "Invalid JSON", status: "failed", reason: "Not valid JSON. Fix the file and upload again." },
  { name: "binary_renamed.txt", what: "Binary file renamed to .txt", status: "failed", reason: "Looks like a binary file, not text." },
  { name: "photo_renamed.txt", what: "PNG renamed to .txt", status: "failed", reason: "This is really a PNG file, not .txt. This type is not supported." },
  { name: "report_really_a_pdf.txt", what: "PDF renamed to .txt", status: "failed", reason: "This is really a PDF file, not .txt. Rename it to .pdf and upload again." },
  { name: "spec_really_a_docx.xlsx", what: "DOCX renamed to .xlsx", status: "failed", reason: "This is really a DOCX file, not .xlsx. Rename it to .docx and upload again." },
  { name: "locked_handbook.pdf", what: "PDF with a password", status: "locked", reason: locked },
  { name: "locked_hauler_x2_spec.docx", what: "DOCX with a password", status: "locked", reason: locked },
  { name: "locked_q3_sales_review.pptx", what: "PPTX with a password", status: "locked", reason: locked },
  { name: "locked_parts_inventory.xlsx", what: "XLSX with a password", status: "locked", reason: locked },
  { name: "empty.txt", what: "Zero-byte file", status: "empty", reason: "File is empty (0 bytes)." },
  { name: "blank_lines.txt", what: "Only blank lines", status: "empty", reason: "No readable text found in this file." },
  { name: "scanned_like.pdf", what: "PDF with no text layer", status: "scanned", reason: "Looks like a scan, text not readable." },
  { name: "bad_encoding.txt", what: "Text with unreadable characters", status: "warning", reason: "Some characters could not be read and were replaced. Check the file encoding." },
  { name: "tamil_notes.txt", what: "Tamil text", status: "warning", reason: "Mostly non-English text. Search may be unreliable because the embedding model is English-focused." },
  { name: "📊 Q3 notes 🚀.txt", what: "Emoji in the filename", status: "loaded", reason: "Read fine." },
];

export const badFileCrashes = 0;
