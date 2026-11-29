import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { isValidEmail, isValidName, isValidPhone } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      serviceId,
      serviceName,
      duration,
      price,
      appointmentDate,
      appointmentTime,
      timezone,
      firstName,
      lastName,
      email,
      phone,
      country,
      notes,
      paymentIntentId,
      paymentStatus = "paid",
    } = body;

    // Basic validation
    if (!firstName || !lastName || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required contact details." },
        { status: 400 }
      );
    }

    if (!isValidName(firstName) || !isValidName(lastName)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid first and last name." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid contact number (7 to 15 digits)." },
        { status: 400 }
      );
    }

    if (!appointmentDate || !appointmentTime) {
      return NextResponse.json(
        { success: false, error: "Please select an appointment date and time slot." },
        { status: 400 }
      );
    }

    const bookingId = "SCIS-CNS-" + Math.floor(100000 + Math.random() * 900000);

    // Insert into Supabase DB table consultation_bookings
    const { data: dbData, error: dbError } = await supabase
      .from("consultation_bookings")
      .insert([
        {
          booking_id: bookingId,
          service_id: serviceId || "telephone-consultation",
          service_name: serviceName || "Telephone/Skype Consultation",
          duration: duration || "30 minutes",
          price: Number(price) || 100.0,
          currency: "CAD",
          appointment_date: appointmentDate,
          appointment_time: appointmentTime,
          timezone: timezone || "Mountain Time (Edmonton / Calgary)",
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          country: country || "Pakistan",
          notes: notes ? notes.trim() : null,
          payment_status: paymentStatus,
          payment_intent_id: paymentIntentId || null,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("[API /api/consultation/book] Supabase DB Insert Error:", dbError);
      return NextResponse.json(
        { success: false, error: "Database error saving your consultation booking." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      bookingId,
      booking: dbData,
      message: "Consultation booked successfully!",
    });
  } catch (error: unknown) {
    const errorMsg =
      error instanceof Error ? error.message : "Internal server error";
    console.error("[API /api/consultation/book] Exception:", errorMsg);
    return NextResponse.json(
      { success: false, error: errorMsg },
      { status: 500 }
    );
  }
}
