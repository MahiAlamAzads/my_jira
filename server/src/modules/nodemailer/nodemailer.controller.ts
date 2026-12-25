import { Request, Response } from "express";

export const mail = async (req: Request, res: Response) => {
  const { to, subject, html, text, cc, bcc, attachments } = req.body;

  
};
