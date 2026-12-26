import { Request, Response } from "express";
import { sendError, sendSuccess } from "../../utils/apiResponse.js";
import { sendEmail } from "./mail.service.js";

export const mail = async (req: Request, res: Response) => {
  console.log("opus");
  const { to, subject, html, text, cc, bcc, attachments } = req.body ?? {};
  if (!to || !subject || !html) {
    sendError(res, {
      message: "atleast, to, subject and html is required",
      statusCode: 404,
    });
  }

  const result = await sendEmail({
    to,
    subject,
    html,
    text,
    cc,
    bcc,
    attachments,
  });

  console.log("result for NODEMAILER: ", result);

  return sendSuccess(res, {
    message: "message sent successful",
    data: result,
  });
};
