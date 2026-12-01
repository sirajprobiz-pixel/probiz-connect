import emailjs from "@emailjs/browser";
import { buildEnquiryBody } from "../academy/demo-enquiry";
import type { CalendarNotes } from "../components/ui/tear-off-calendar";

export type EnquiryContext = { interest: string; booking?: boolean; notes?: CalendarNotes };
export function prepareEnquiry(form: HTMLFormElement, context: EnquiryContext) {
  const data = new FormData(form);
  const name = String(data.get("from_name") || "").trim().replace(/\s+/g, " ");
  const email = String(data.get("from_email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const date = String(data.get("date") || "").trim();
  const interest = String(data.get("interest") || context.interest).trim();
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) errors.from_name = "Enter your name using 2–100 characters.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.from_email = "Enter a valid email address, such as name@company.com.";
  if (message.length < 10 || message.length > 3000) errors.message = "Tell us a little more using 10–3,000 characters.";
  if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(`${date}T12:00:00Z`)) || new Date(`${date}T12:00:00Z`).toISOString().slice(0, 10) !== date || date < today)) errors.date = "Choose today or a future date for your preferred demo.";
  if (!interest || interest.length > 200) errors.interest = "Choose a valid area of interest.";
  return {
    errors,
    // Names match the supplied EmailJS template exactly. Other enquiry details
    // belong inside message so they appear in the existing customer-message block.
    params: {
      from_name: name,
      from_email: email,
      newsletter: data.get("newsletter") === "yes" ? "Yes — opted in" : "No — not opted in",
      message: `${context.booking ? "Book a Demo request" : "Contact enquiry"}\n\n${buildEnquiryBody({ name, email, interest, date, message }, context.booking ? context.notes : {})}`,
      reply_to: email,
    },
  };
}

export async function sendEnquiry(params: ReturnType<typeof prepareEnquiry>["params"]) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  if (!serviceId || !templateId || !publicKey) throw new Error("EMAIL_CONFIG_MISSING");
  await emailjs.send(serviceId, templateId, params, { publicKey, limitRate: { id: "probiz-enquiries", throttle: 1000 } });

  // The primary enquiry is already accepted. A confirmation failure must never
  // turn this into a failed enquiry and invite a duplicate team notification.
  const autoReplyId = import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID?.trim();
  if (!autoReplyId || autoReplyId === templateId) return { autoReplySent: false };
  try {
    // EmailJS allows one request per second, including different templates.
    await new Promise(resolve => setTimeout(resolve, 1100));
    await emailjs.send(serviceId, autoReplyId, {
      ...params,
      to_name: params.from_name,
      to_email: params.from_email,
      reply_to: "info@dealerconnect.in",
    }, { publicKey, limitRate: { id: "probiz-enquiries", throttle: 1000 } });
    return { autoReplySent: true };
  } catch {
    return { autoReplySent: false };
  }
}
