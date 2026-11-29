import { NextRequest, NextResponse } from "next/server";
import { stripe, isStripeConfigured } from "@/lib/stripe";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, currency = "cad", serviceName, email } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { success: false, error: "Invalid consultation amount." },
        { status: 400 }
      );
    }

    // Amount in cents (e.g. CA$100.00 -> 10000 cents)
    const amountInCents = Math.round(Number(amount) * 100);

    // If Stripe credentials have been provided by the user
    if (isStripeConfigured && stripe) {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: currency.toLowerCase(),
        description: `Suncore Immigration Consultation: ${serviceName || "Consultation"}`,
        receipt_email: email || undefined,
        automatic_payment_methods: {
          enabled: true,
        },
      });

      return NextResponse.json({
        success: true,
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        isLiveStripe: true,
      });
    }

    // Graceful demo/test mode before user provides live Stripe keys
    return NextResponse.json({
      success: true,
      clientSecret: "pi_demo_" + Math.random().toString(36).substring(2, 15),
      paymentIntentId: "pi_mock_" + Math.floor(100000 + Math.random() * 900000),
      isLiveStripe: false,
      message:
        "Stripe credentials not yet detected in .env.local. Ready to receive credentials.",
    });
  } catch (error: unknown) {
    const errorMsg =
      error instanceof Error ? error.message : "Failed to create payment intent";
    console.error("[API /api/consultation/create-payment-intent] Error:", errorMsg);
    return NextResponse.json(
      { success: false, error: errorMsg },
      { status: 500 }
    );
  }
}
