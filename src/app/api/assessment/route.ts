import { NextRequest, NextResponse } from "next/server";
import { generateSubmissionPdf, PdfSection } from "@/lib/pdfGenerator";
import { supabase } from "@/lib/supabase";
import { isValidEmail } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let formType = "assessment";
    let documentTitle = "Immigration Assessment";
    let submissionId = "SCIS-" + Math.floor(100000 + Math.random() * 900000);
    let applicantName = "Applicant";
    let applicantEmail = "";
    let applicantPhone = "";
    let sections: PdfSection[] = [];
    let cvBuffer: Buffer | null = null;
    let cvFileName: string | null = null;
    let cvContentType = "application/pdf";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const payloadStr = formData.get("payload") as string | null;

      if (payloadStr) {
        try {
          const parsed = JSON.parse(payloadStr);
          formType = parsed.formType || formType;
          documentTitle = parsed.documentTitle || documentTitle;
          submissionId = parsed.submissionId || submissionId;
          applicantName = parsed.applicantName || applicantName;
          applicantEmail = parsed.applicantEmail || applicantEmail;
          applicantPhone = parsed.applicantPhone || applicantPhone;
          sections = parsed.sections || [];
        } catch (e) {
          console.error("Failed to parse form payload json:", e);
        }
      }

      // Check for uploaded CV file
      const uploadedFile = formData.get("cvFile") as File | null;
      if (uploadedFile && typeof uploadedFile.arrayBuffer === "function") {
        const fileBuffer = Buffer.from(await uploadedFile.arrayBuffer());
        if (fileBuffer.length > 0) {
          cvBuffer = fileBuffer;
          cvFileName = uploadedFile.name || "Applicant_CV.pdf";
          cvContentType = uploadedFile.type || "application/pdf";
        }
      }
    } else {
      const body = await req.json();
      formType = body.formType || formType;
      documentTitle = body.documentTitle || documentTitle;
      submissionId = body.submissionId || submissionId;
      applicantName = body.applicantName || applicantName;
      applicantEmail = body.applicantEmail || applicantEmail;
      applicantPhone = body.applicantPhone || applicantPhone;
      sections = body.sections || [];
    }

    if (!applicantEmail || !isValidEmail(applicantEmail)) {
      return NextResponse.json(
        { success: false, error: "A valid applicant email address is required." },
        { status: 400 }
      );
    }

    const submissionDate = new Date().toLocaleString("en-CA", {
      timeZone: "America/Toronto",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // Upload CV file to Supabase Storage if provided
    let cvFileUrl: string | null = null;
    if (cvBuffer && cvFileName) {
      try {
        const sanitizedFileName = cvFileName.replace(/[^a-zA-Z0-9._-]/g, "_");
        const storagePath = `resumes/${submissionId}_${sanitizedFileName}`;
        const { error: cvUploadError } = await supabase.storage
          .from("assessment-files")
          .upload(storagePath, cvBuffer, {
            contentType: cvContentType,
            upsert: true,
          });

        if (!cvUploadError) {
          const { data: cvPublicUrlData } = supabase.storage
            .from("assessment-files")
            .getPublicUrl(storagePath);
          cvFileUrl = cvPublicUrlData?.publicUrl || null;
        } else {
          console.warn("[API /api/assessment] CV storage upload warning:", cvUploadError);
        }
      } catch (cvErr) {
        console.warn("[API /api/assessment] CV upload exception:", cvErr);
      }
    }

    // Generate Assessment Summary PDF and upload to Supabase Storage
    let pdfUrl: string | null = null;
    try {
      const pdfBuffer = generateSubmissionPdf({
        documentTitle,
        formType: formType.toUpperCase(),
        submissionId,
        submissionDate,
        sections,
      });

      const pdfPath = `evaluations/Suncore_Assessment_${submissionId}.pdf`;
      const { error: pdfUploadError } = await supabase.storage
        .from("assessment-files")
        .upload(pdfPath, pdfBuffer, {
          contentType: "application/pdf",
          upsert: true,
        });

      if (!pdfUploadError) {
        const { data: pdfPublicUrlData } = supabase.storage
          .from("assessment-files")
          .getPublicUrl(pdfPath);
        pdfUrl = pdfPublicUrlData?.publicUrl || null;
      } else {
        console.warn("[API /api/assessment] PDF storage upload warning:", pdfUploadError);
      }
    } catch (pdfErr) {
      console.warn("[API /api/assessment] PDF generation warning:", pdfErr);
    }

    // Insert assessment record directly into Supabase DB
    const { data: dbData, error: dbError } = await supabase
      .from("assessment_submissions")
      .insert([
        {
          submission_id: submissionId,
          form_type: formType,
          document_title: documentTitle,
          applicant_name: applicantName.trim(),
          applicant_email: applicantEmail.trim().toLowerCase(),
          applicant_phone: applicantPhone ? applicantPhone.trim() : null,
          sections: sections,
          cv_file_name: cvFileName,
          cv_file_url: cvFileUrl,
          pdf_url: pdfUrl,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("[API /api/assessment] Supabase DB Insert Error:", dbError);
      return NextResponse.json(
        { success: false, error: "Failed to store assessment in Supabase database." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      submissionId,
      data: dbData,
    });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : "Internal server error";
    console.error("[API /api/assessment] Error:", errorMsg);
    return NextResponse.json(
      { success: false, error: errorMsg },
      { status: 500 }
    );
  }
}
