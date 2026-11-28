import "./globals.css";
import { Montserrat } from "next/font/google";
import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import SessionExpiryNotice from "@/components/Auth/SessionExpiryNotice";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata = {
  title: "Jasmin Gubeljić",
  description: "Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before hydration */}
      <body className={montserrat.className} suppressHydrationWarning>
        <header>
          <Navigation />
        </header>
        <main>{children}</main>
        <Footer />
        <SessionExpiryNotice />
      </body>
    </html>
  );
}
