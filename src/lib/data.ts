// Business facts come from militarycarservice.com. Reviews and admin figures are
// labelled samples for the prototype and must be replaced with real data.

export const site = {
  name: "Military Car Service",
  phone: "07157 5377196",
  phoneHref: "tel:+4971575377196",
  whatsapp: "+49 171 7325983",
  whatsappHref: "https://wa.me/491717325983",
  emailAppointments: "appointments@militarycarservice.com",
  emailDom: "dom@militarycarservice.com",
  street: "Karl-Benz-Str. 17",
  town: "71093 Weil im Schönbuch",
  bookingUrl: "https://www.etermin.net/militarycarservice",
  offerFormUrl: "https://form.jotform.com/260212217151037",
  googleReviews: "https://www.google.com/search?q=Military+Car+Service+Weil+im+Sch%C3%B6nbuch",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/sell", label: "Sell your car" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export type Review = { q: string; tone: string; span: string; av: string; initials: string; role: string };

export const sampleReviews: Review[] = [
  { q: "Our Tahoe threw a code two weeks before PCS. The part came from the States in days and every line on the bill was explained.", tone: "", span: "c6", av: "#2f5bff", initials: "JM", role: "Air Force family" },
  { q: "Finally a shop that knows a RAM from the inside.", tone: "sd", span: "c3", av: "#8a5a00", initials: "TK", role: "Soldier, Panzer" },
  { q: "Towed, fixed, tested and back in two days.", tone: "dark", span: "c3", av: "#ff5a1f", initials: "LS", role: "Navy spouse" },
  { q: "Sold our minivan the week we left. Offer, payment, deregistration, done.", tone: "sg", span: "c4", av: "#1f6b45", initials: "AR", role: "Army family" },
  { q: "No upselling, no surprises. Just honest work on our Jeep.", tone: "", span: "c4", av: "#0b6b93", initials: "MB", role: "Marine" },
  { q: "They handled every German form so I didn't have to.", tone: "bl", span: "c4", av: "#2f5bff", initials: "CP", role: "DoD civilian" },
  { q: "Dom gets it. He grew up on base too.", tone: "rs", span: "c5", av: "#b3261e", initials: "DW", role: "Retiree" },
  { q: "Fast turnaround on our F-150 brakes with U.S. parts on the shelf.", tone: "", span: "c7", av: "#0b0d12", initials: "RH", role: "Soldier, Kelley" },
];

export const demoWeek: [string, number][] = [["Mon", 7], ["Tue", 9], ["Wed", 6], ["Thu", 11], ["Fri", 10], ["Sat", 4]];

export const demoToday: [string, string, string][] = [
  ["08:00", "F-150 · brakes", "sd"],
  ["09:30", "Tahoe · diagnostics", "bl"],
  ["11:00", "Tow · Patch Barracks", "or"],
  ["13:30", "Wrangler · inspection", "sg"],
  ["15:00", "Minivan offer viewing", "rs"],
];

export const demoBookings: [string, string, string, string, string, string][] = [
  ["Customer A", "2017 Chevrolet Tahoe", "Diagnostics", "Today 09:30", "In progress", "bl"],
  ["Customer B", "2019 Ford F-150", "Brakes", "Today 08:00", "Ready", "sg"],
  ["Customer C", "2015 Jeep Wrangler", "Inspection", "Today 13:30", "Booked", "sd"],
  ["Customer D", "2020 RAM 1500", "Towing", "Tue 10:00", "Booked", "sd"],
  ["Customer E", "2016 Dodge Grand Caravan", "Sell offer", "Wed 12:00", "Offer sent", "or"],
  ["Customer F", "2018 GMC Yukon", "Paperwork", "Thu 15:00", "Waiting parts", "rs"],
];

const u = (id: string, w = 500) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=60`;

export type OfferCard = { id: string; title: string; note: string; img: string };

export const demoLanes: Record<string, OfferCard[]> = {
  "New request": [
    { id: "o1", title: "2014 Ford Explorer", note: "PCS in 3 weeks", img: u("photo-1756608653837-d9412d0d6630") },
    { id: "o2", title: "2012 Jeep Liberty", note: "Needs work", img: u("photo-1703127536846-ca9a59b001c7") },
  ],
  "Offer sent": [{ id: "o3", title: "2016 Grand Caravan", note: "Runs great", img: u("photo-1770739522826-f8afddcb2628") }],
  Bought: [{ id: "o4", title: "2011 Silverado", note: "Towed in", img: u("photo-1694960047445-cfa6c7278197") }],
};
