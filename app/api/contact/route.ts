import { Resend } from "resend"
import { NextResponse } from "next/server"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email, subject, message } = await req.json()

  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "atharva3895@gmail.com",
      subject: `Portfolio: ${subject}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0d0d0d; color: #f5f5f5; border-radius: 12px;">
          <h2 style="color: #FF6B35; margin-bottom: 24px;">New message from ${name}</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #a0a0a0; width: 80px;">From</td>
              <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #FF6B35;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a0a0a0;">Subject</td>
              <td style="padding: 8px 0;">${subject}</td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid rgba(255,107,53,0.15); margin: 20px 0;" />
          <p style="color: #a0a0a0; margin-bottom: 8px;">Message</p>
          <p style="line-height: 1.6; white-space: pre-wrap;">${message}</p>
        </div>
      `,
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Resend error:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
