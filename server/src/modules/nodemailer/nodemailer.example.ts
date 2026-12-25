import { sendEmail } from "./nodemailer.service.js";

// 1. Simple transactional email (e.g., Welcome or OTP)
sendEmail({
  to: "user@example.com",
  subject: "Verify Your Account",
  html: "<h1>Welcome!</h1><p>Your OTP code is <b>482910</b>.</p>",
});

// 2. Email with attachments and CC
sendEmail({
  to: ["client@example.com", "partner@example.com"],
  cc: "manager@yourdomain.com",
  subject: "Monthly Invoice",
  html: "<p>Please find your attached invoice.</p>",
  attachments: [
    {
      filename: "invoice.pdf",
      path: "./files/invoice.pdf",
    },
  ],
});
