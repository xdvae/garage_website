import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import Interactions from "@/components/Interactions";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Military Car Service · Stateside service, German precision",
    template: "%s · Military Car Service",
  },
  description:
    "American-owned repair shop near Stuttgart for U.S.-spec cars, trucks, SUVs and minivans. Repairs, inspections, towing, and fair cash offers for your car.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='10' fill='%230b0d12'/%3E%3Cpath d='M16 7l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6-5-2.9-5 2.9 1.2-5.6-4.2-3.8 5.6-.6z' fill='%23ff5a1f'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = { themeColor: "#fafaf7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="topblur" aria-hidden="true"><i /><i /><i /></div>
        <Nav />
        <main>{children}</main>
        <Interactions />
      </body>
    </html>
  );
}
