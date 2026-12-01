import { ArrowDownRight } from "lucide-react";
import { TearOffCalendar, type CalendarNotes } from "../components/ui/tear-off-calendar";
import "./demo-planner.css";

type Props = { today:Date; selectedDate:string; onDateSelect:(date:string)=>void; notes:CalendarNotes; onNotesChange:(notes:CalendarNotes)=>void };
export default function DemoPlanner({today,selectedDate,onDateSelect,notes,onNotesChange}:Props) {
  const label=selectedDate ? new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"long",year:"numeric"}).format(new Date(`${selectedDate}T12:00:00`)) : "Choose a preferred day";
  return <section className="ac-section demo-planner" aria-labelledby="demo-planner-title">
    <div className="demo-planner-heading"><div><span className="ac-kicker">Your Probiz Connect walkthrough</span><h2 id="demo-planner-title">Your operations.<br/><em>One connected platform.</em></h2></div><p>See how Probiz Connect brings sales, dealer networks, field teams, and partner loyalty together. Pick a preferred demo date and tell us which workflows matter most to your business.</p></div>
    <div className="demo-planner-layout"><div className="demo-calendar-scope"><TearOffCalendar today={today} minDate={today} selectedDate={selectedDate || undefined} onDateSelect={onDateSelect} notes={notes} onNotesChange={onNotesChange} accent="#2563c9" locale="en-IN" weekStartsOn={1} fontFamily='"Onest",system-ui,sans-serif' noteFontFamily='"Onest",system-ui,sans-serif' loadNoteFont={false}/></div>
      <aside className="demo-planner-instructions"><h3>Make the demo yours.</h3><ol><li>Choose a preferred day for your product walkthrough.</li><li>Add your priorities: order processing, dealer inventory, field productivity, partner rewards, or integrations.</li><li>Share your business details in the enquiry form so our team can plan a relevant demo.</li></ol><div className="demo-planner-selection" aria-live="polite"><span>Your preferred date</span><strong>{label}</strong><p>Dates are preferences. Our team will confirm availability and the demo time with you.</p><a href="#demo-enquiry-form">Continue to your enquiry<ArrowDownRight size={16} aria-hidden="true"/></a></div></aside>
    </div><p className="demo-planner-note">Pull a sheet or use the arrows to browse months. Saved discussion notes are included in your email enquiry.</p>
  </section>;
}
