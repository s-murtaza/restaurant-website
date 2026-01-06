import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/main-header";
import CartModal from "@/components/cart";
import CheckoutModal from "@/components/checkout";
import SuccessModal from "@/components/success";
import Footer from "@/components/footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Good Eats",
  description: "Order Delicious Food Online",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CartModal />
        <CheckoutModal />
        <SuccessModal/>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
