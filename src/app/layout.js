import Providers from "@/components/Providers/Providers";
import "./globals.css";
;

export const metadata = {
  metadataBase: new URL("https://www.greenpulsesolution.com"),
  title: {
    default: "Green Pulse Solution | EPR & Circular Economy Advisor, India",
    template: "%s | Green Pulse Solution",
  },
  description:
    "Green Pulse Solution helps producers, importers and brand owners build compliant, cost-efficient and traceable EPR systems in India — across electronics, EV and batteries, tyres, lubricants and metals.",
};

export default function RootLayout({ children }) {


  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
