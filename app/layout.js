import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

export const metadata = {
  title: "ArbiX – Smart Arbitrage Tracker",
  description: "Track crypto and dollar arbitrage opportunities in real-time with ArbiX.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-grow p-6">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
