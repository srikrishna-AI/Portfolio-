import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Sri Krishna Garishapati | Data Analyst & AI-ML Portfolio",
  description: "B.Tech graduate in AI & Machine Learning, specializing in Data Analysis, SQL, Power BI, Streamlit, and Python data pipelines.",
  keywords: ["Data Analyst", "Machine Learning Engineer", "Python Developer", "Power BI Developer", "SQL Analyst", "Streamlit Apps"],
  openGraph: {
    title: "Sri Krishna Garishapati | Data Analyst & AI-ML Portfolio",
    description: "B.Tech graduate in AI & Machine Learning, specializing in Data Analysis, SQL, Power BI, Streamlit, and Python data pipelines.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 antialiased bg-dot-pattern selection:bg-accent-cyan/20 selection:text-accent-cyan">
        <Navbar />
        <main className="flex-grow pt-24 md:pt-28">
          {children}
        </main>
        
        {/* Persistent Premium Footer */}
        <footer className="border-t border-zinc-900 bg-zinc-950/60 py-10 text-center text-xs text-zinc-500 font-mono">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Sri Krishna Garishapati. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Built with 
              <span className="text-accent-cyan hover:text-accent-indigo transition-colors duration-200">Next.js</span> 
              & 
              <span className="text-accent-cyan hover:text-accent-indigo transition-colors duration-200">Tailwind CSS</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
