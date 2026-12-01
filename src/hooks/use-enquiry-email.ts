import { useRef, useState, type FormEvent } from "react";
import { prepareEnquiry, sendEnquiry, type EnquiryContext } from "../lib/enquiry-email";
import "../enquiry-form.css";

export function useEnquiryEmail() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const locked = useRef(false);
  const [confirmationNotice, setConfirmationNotice] = useState("");
  function clearFeedback(event?: FormEvent<HTMLFormElement>) {
    const input = event?.target;
    if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement || input instanceof HTMLSelectElement) input.setCustomValidity("");
    if (!locked.current) { setStatus("idle"); setError(""); setConfirmationNotice(""); }
  }
  async function submit(event: FormEvent<HTMLFormElement>, context: EnquiryContext) {
    event.preventDefault();
    if (locked.current || status === "success") return;
    const form = event.currentTarget;
    for (const input of Array.from(form.elements)) {
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement || input instanceof HTMLSelectElement) input.setCustomValidity("");
    }
    const { errors, params } = prepareEnquiry(form, context);
    for (const [name, message] of Object.entries(errors)) {
      const input = form.elements.namedItem(name);
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement || input instanceof HTMLSelectElement) input.setCustomValidity(message);
    }
    if (!form.reportValidity()) return;
    locked.current = true;
    setStatus("sending"); setError(""); setConfirmationNotice("");
    try {
      const result = await sendEnquiry(params);
      setStatus("success");
      setConfirmationNotice(result.autoReplySent
        ? "A confirmation email has been sent to your email address. Please check your inbox or spam folder."
        : "Your enquiry was sent, but we couldn’t send the confirmation email. You don’t need to submit again.");
    }
    catch (failure) {
      const code = (failure as { status?: number })?.status;
      setError(code === 429 ? "Too many requests. Please wait a moment and try again." : "We couldn’t send your enquiry. Please try again, or email info@dealerconnect.in directly.");
      setStatus("error");
    } finally { locked.current = false; }
  }
  return { status, error, confirmationNotice, submit, clearFeedback, sending: status === "sending" };
}
