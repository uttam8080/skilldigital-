import { Inter, Gravitas_One } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const gravitasOne = Gravitas_One({
  subsets: ["latin"],
  variable: "--font-gravitas",
  weight: "400",
  display: "swap",
});

export const metadata = {
  title: "Digiminds — One Investment. Unlimited Knowledge.",
  description:
    "Master AI, Digital Marketing, SEO, Automation, Website Development, Freelancing, and more with a one-time ₹699 digital video library.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${gravitasOne.variable} dark`}>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-violet-500/20 selection:text-indigo-950">
        <MotionProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
