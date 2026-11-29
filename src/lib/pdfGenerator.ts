import { jsPDF } from "jspdf";

export interface PdfField {
  label: string;
  value: string | number | boolean | null | undefined;
}

export interface PdfSection {
  title: string;
  fields: PdfField[];
}

export interface GeneratePdfOptions {
  documentTitle: string;
  formType: string;
  submissionId?: string;
  submissionDate?: string;
  sections: PdfSection[];
}

/**
 * Generates a clean, branded PDF document for contact or assessment submissions.
 */
export function generateSubmissionPdf(options: GeneratePdfOptions): Buffer {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;

  let currentY = margin;

  const checkPageBreak = (neededHeight: number) => {
    if (currentY + neededHeight > pageHeight - 20) {
      doc.addPage();
      currentY = margin;
      drawPageHeader(false);
    }
  };

  const drawPageHeader = (isFirstPage: boolean) => {
    // Red brand top strip
    doc.setFillColor(200, 16, 46); // #c8102e brand red
    doc.rect(margin, currentY, contentWidth, 3, "F");
    currentY += 8;

    if (isFirstPage) {
      // Company name
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(15, 23, 42); // #0f172a
      doc.text("SUNCORE IMMIGRATION SOLUTIONS", margin, currentY);

      // Tagline
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text("Authorized Canadian Immigration Evaluation Dossier", margin, currentY + 5);

      // Reference Box (Right-aligned)
      const refId = options.submissionId || "INQ-" + Date.now().toString().slice(-6);
      const dateStr = options.submissionDate || new Date().toLocaleString("en-CA", { timeZone: "America/Toronto" });

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(200, 16, 46);
      doc.text(`REF: ${refId}`, pageWidth - margin, currentY, { align: "right" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(`Date: ${dateStr}`, pageWidth - margin, currentY + 5, { align: "right" });

      currentY += 14;

      // Document Title Banner
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, currentY, contentWidth, 14, 2, 2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text(options.documentTitle.toUpperCase(), margin + 4, currentY + 9);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(200, 16, 46);
      doc.text(options.formType, pageWidth - margin - 4, currentY + 9, { align: "right" });

      currentY += 19;
    } else {
      // Subsequent page compact header
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(`SUNCORE IMMIGRATION — ${options.documentTitle} (${options.submissionId || ""})`, margin, currentY);
      currentY += 6;
      doc.setDrawColor(226, 232, 240);
      doc.line(margin, currentY, pageWidth - margin, currentY);
      currentY += 6;
    }
  };

  // Draw initial header
  drawPageHeader(true);

  // Render each section
  for (let sIdx = 0; sIdx < options.sections.length; sIdx++) {
    const section = options.sections[sIdx];
    checkPageBreak(18);

    // Section Header
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.rect(margin, currentY, contentWidth, 7, "FD");

    // Red left marker on section header
    doc.setFillColor(200, 16, 46);
    doc.rect(margin, currentY, 2.5, 7, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(section.title, margin + 5, currentY + 5);

    currentY += 9;

    // Filter non-empty fields
    const validFields = section.fields.filter(
      (f) => f.value !== null && f.value !== undefined && f.value !== ""
    );

    if (validFields.length === 0) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8.5);
      doc.setTextColor(148, 163, 184);
      doc.text("No data provided for this section.", margin + 4, currentY + 4);
      currentY += 8;
      continue;
    }

    // Render fields in clean grid/rows
    for (let fIdx = 0; fIdx < validFields.length; fIdx++) {
      const field = validFields[fIdx];
      const valStr = String(field.value);

      // Check if value is long multiline text
      const isLongText = valStr.length > 60 || valStr.includes("\n");

      if (isLongText) {
        // Multi-line block
        const splitText = doc.splitTextToSize(valStr, contentWidth - 8);
        const blockHeight = 6 + splitText.length * 4.5 + 4;
        checkPageBreak(blockHeight);

        doc.setFillColor(250, 250, 250);
        doc.setDrawColor(241, 245, 249);
        doc.roundedRect(margin, currentY, contentWidth, blockHeight - 2, 1, 1, "FD");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        doc.text(field.label.toUpperCase(), margin + 4, currentY + 4.5);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(15, 23, 42);
        doc.text(splitText, margin + 4, currentY + 9);

        currentY += blockHeight;
      } else {
        // Single row
        checkPageBreak(7);

        // Alternating row background
        if (fIdx % 2 === 0) {
          doc.setFillColor(248, 250, 252);
          doc.rect(margin, currentY, contentWidth, 6, "F");
        }

        // Label
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        const labelText = field.label + ":";
        doc.text(labelText, margin + 3, currentY + 4.2);

        // Value
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(15, 23, 42);
        doc.text(valStr, margin + 65, currentY + 4.2);

        currentY += 6.5;
      }
    }

    currentY += 4; // spacing between sections
  }

  // Add Footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);

    // Footer divider line
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      "CONFIDENTIAL — Suncore Immigration Solutions | www.suncoreimmigration.com | info@suncoreimmigration.com",
      margin,
      pageHeight - 8
    );

    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 8, {
      align: "right",
    });
  }

  return Buffer.from(doc.output("arraybuffer"));
}
