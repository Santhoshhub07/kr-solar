import { Bebas_Neue, Merriweather, Valley_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import PageLoader from "@/components/PageLoader";
import "./globals.css";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const valleySans = Valley_Sans({
  variable: "--font-valley-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  title: "KR | Clean Power for Homes & Businesses",
  description:
    "High-efficiency solar panel systems designed for homes and businesses ready to harness clean, reliable energy.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${valleySans.variable} ${merriweather.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-slate-900">
        <PageLoader />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
