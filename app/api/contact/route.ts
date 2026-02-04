import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email using service like SendGrid, Resend, or Nodemailer
    // 3. Send notification to admin

    // Example with environment variables:
    // const apiKey = process.env.SENDGRID_API_KEY;
    // const adminEmail = process.env.ADMIN_EMAIL;

    // For now, just log and return success
    console.log("Contact form submission:", { name, email, message });

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been received. We'll contact you soon!",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
