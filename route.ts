import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { buildEmailHtml, type QItem, type PersonalData } from "@/lib/emailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const personal = body.personal as PersonalData;
    const general  = body.general  as QItem[];
    const medical  = body.medical  as QItem[];

    const toEmail = process.env.TO_EMAIL || "ohad@levsaar.co.il";
    const now = new Date();

    // ── 1. Save to DB ──────────────────────────────────────
    const record = await prisma.healthForm.create({
      data: {
        firstName:      personal.firstName,
        lastName:       personal.lastName,
        idNumber:       personal.idNumber,
        birthDate:      personal.birthDate,
        phone:          personal.phone,
        email:          personal.email,
        address:        personal.address,
        occupation:     personal.occupation,
        employer:       personal.employer || "",
        gender:         personal.gender,
        generalAnswers: general  as object[],
        medicalAnswers: medical  as object[],
        status:         "completed",
      },
    });

    // ── 2. Send email ──────────────────────────────────────
    const html = buildEmailHtml(personal, general, medical, now);

    const { error } = await resend.emails.send({
      from: "הצהרת בריאות <onboarding@resend.dev>",
      to: [toEmail],
      subject: `📋 הצהרת בריאות חדשה — ${personal.firstName} ${personal.lastName}`,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      // Still return success since DB save worked; email failure shouldn't block user
      return NextResponse.json({ success: true, id: record.id, emailError: error.message });
    }

    return NextResponse.json({ success: true, id: record.id });
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json({ error: "שגיאה פנימית בשרת" }, { status: 500 });
  }
}
