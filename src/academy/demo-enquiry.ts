import type { CalendarNotes } from "../components/ui/tear-off-calendar";

type Enquiry = { name:string; email:string; interest:string; date:string; message:string };
export function buildEnquiryBody(enquiry:Enquiry, notes:CalendarNotes = {}) {
  const body = `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nInterested in: ${enquiry.interest}\nPreferred date: ${enquiry.date || "Flexible"}\n\n${enquiry.message || "I would like to learn more about Probiz Connect."}`;
  const agenda = Object.entries(notes)
    .filter(([,note])=>note.text.trim())
    .sort(([a],[b])=>a.localeCompare(b))
    .map(([date,note])=>`${date}: ${note.text.trim()}`)
    .join("\n");
  return agenda ? `${body}\n\nDemo discussion notes:\n${agenda}` : body;
}
