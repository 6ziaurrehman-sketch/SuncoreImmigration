import { NextRequest, NextResponse } from "next/server";
import { generateSubmissionPdf } from "@/lib/pdfGenerator";
import { supabase } from "@/lib/supabase";
import { isValidEmail, isValidName, isValidPhone } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, whatsapp, interest, country, message } = body;

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "Name and email are required." },
        { status: 400 }
      );
    }

    if (!isValidName(name)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide a valid full name (letters only, min 2 characters).",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide a valid email address (e.g. name@domain.com).",
        },
        { status: 400 }
      );
    }

    if (whatsapp && !isValidPhone(whatsapp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide a valid contact number (7 to 15 digits).",
        },
        { status: 400 }
      );
    }

    const submissionId = "SCIS-CNT-" + Math.floor(100000 + Math.random() * 900000);
    const submissionDate = new Date().toLocaleString("en-CA", {
      timeZone: "America/Toronto",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // Generate PDF summary and store in Supabase Storage if possible
    let pdfUrl: string | null = null;
    try {
      const pdfBuffer = generateSubmissionPdf({
        documentTitle: "Contact Us Inquiry",
        formType: "General Contact Form",
        submissionId,
        submissionDate,
        sections: [
          {
            title: "1. Contact & Applicant Details",
            fields: [
              { label: "Full Name", value: name },
              { label: "Email Address", value: email },
              { label: "WhatsApp / Phone", value: whatsapp || "Not provided" },
              { label: "Country of Residence", value: country || "Not provided" },
              { label: "Area of Interest", value: interest || "General Inquiry" },
            ],
          },
          {
            title: "2. Inquiry Message",
            fields: [
              { label: "Client Message", value: message || "No message provided." },
            ],
          },
        ],
      });

      const pdfPath = `contacts/Suncore_Contact_${submissionId}.pdf`;
      const { error: uploadError } = await supabase.storage
        .from("assessment-files")
        .upload(pdfPath, pdfBuffer, {
          contentType: "application/pdf",
          upsert: true,
        });

      if (!uploadError) {
        const { data: publicUrlData } = supabase.storage
          .from("assessment-files")
          .getPublicUrl(pdfPath);
        pdfUrl = publicUrlData?.publicUrl || null;
      } else {
        console.warn("[API /api/contact] Storage PDF upload warning:", uploadError);
      }
    } catch (pdfErr) {
      console.warn("[API /api/contact] PDF generation warning:", pdfErr);
    }

    // Insert contact inquiry directly into Supabase DB
    const { data: dbData, error: dbError } = await supabase
      .from("contact_submissions")
      .insert([
        {
          submission_id: submissionId,
          name: name.trim(),
          email: email.trim().toLowerCase(),
          whatsapp: whatsapp ? whatsapp.trim() : null,
          interest: interest || "General Inquiry",
          country: country || null,
          message: message ? message.trim() : null,
          pdf_url: pdfUrl,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("[API /api/contact] Supabase DB Insert Error:", dbError);
      return NextResponse.json(
        { success: false, error: "Failed to store contact submission in Supabase database." },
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
    console.error("[API /api/contact] Error:", errorMsg);
    return NextResponse.json(
      { success: false, error: errorMsg },
      { status: 500 }
    );
  }
}
