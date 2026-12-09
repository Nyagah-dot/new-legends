import BosonMailClient from "@bosonware-ent/bosonmail";

export const hasEmailEnv = Boolean(process.env.BOSON_MAIL_API_KEY);

export type SendFailure = { recipient: string; error: string };
export type SendResult =
  | { ok: true; message: string }
  | { ok: false; error: string; code?: string };

export async function sendEmail(input: {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
}): Promise<SendResult> {
  const key = process.env.BOSON_MAIL_API_KEY;

  if (!key) return { ok: false, error: "Email isn't configured (BOSON_MAIL_API_KEY).", code: "not_configured" };

  const client = new BosonMailClient({
    apiKey: key,
  });

  const response = await client.sendEmail(input.to, input.subject, {
    text: input.text,
    html: input.html
  });

  if (!response.success) {
    return { ok: false, error: "Email could not be sent.", code: "send_failed" };
  }

  return { ok: true, message: "Email sent successfully." };
}
