import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async ({ to, subject, text, html }) => {
  // Temporarily disable email notifications
  if (process.env.ENABLE_EMAIL_NOTIFICATIONS !== "true") {
    console.log("Email notifications disabled.");
    return;
  }

  try {
    const info = await transporter.sendMail({
      from: `"Clutch Auto Sales" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log("📧 Email sent:", info.messageId);
  } catch (err) {
    console.error("❌ Failed to send email:", err);
  }
};
