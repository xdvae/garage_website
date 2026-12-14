import type { Metadata } from "next";
import BookingWidget from "@/components/BookingWidget";

export const metadata: Metadata = { title: 'Book a service', description: 'Pick a day and time for repairs, inspections, towing or paperwork.' };

export default function Page() {
  return (
    <>
        <div className="hero">
          <div className="wrap">
            <div className="head" style={{"marginBottom": "48px"}}>
              <span className="kicker"><i></i>Book a service</span>
              <h1 style={{"fontSize": "clamp(44px,5.6vw,84px)"}}>Pick a day. <span className="serif" style={{"color": "var(--orange)"}}>We'll</span> handle the rest.</h1>
              <p className="lead">Prototype of the booking flow. Live bookings run through the shop's existing eTermin page.</p>
            </div>
            <BookingWidget />
          </div>
        </div>
    </>
  );
}
