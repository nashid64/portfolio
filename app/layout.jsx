import "./globals.css";
import { Geist } from "next/font/google";
import Script from "next/script";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
export const metadata = {
  metadataBase: new URL("https://sofiannashid-horizon-headquarter.pages.dev"),
  title: "Abu Sofian Nashid (Nasid) — Software Engineer",
  description:
    "Official portfolio of Abu Sofian Nashid (also searched as Abu Sufyan, Abu Sofian Nasid, or Nashid), a software engineer working across full-stack development, mobile apps, AI tooling, and IoT.",
  keywords: [
    "Abu Sofian Nashid",
    "Abu Sofian Nasid",
    "Abu Sufian Nashid",
    "Abu Sufyan Nashid",
    "Abu Sofian",
    "Abu Sufyan",
    "Abo Sofian",
    "Nashid",
    "Nasid",
    "Sofian",
    "Sufyan",
    "nashid64",
    "Abu Sofian Nashid Software Engineer",
    "Nashid Portfolio",
  ],
  authors: [{ name: "Abu Sofian Nashid" }],
  creator: "Abu Sofian Nashid",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Abu Sofian Nashid — Software Engineer",
    description:
      "Official portfolio of Abu Sofian Nashid (Nasid / Abu Sufyan), a software engineer working across full-stack development, mobile apps, AI tooling, and IoT.",
    url: "https://sofiannashid-horizon-headquarter.pages.dev",
    siteName: "Abu Sofian Nashid",
    type: "website",
  },
  verification: {
    google: "DX19r-_q5u_Wuaj3Rxe6yQeB5CzhIA6Sg1rh36VmJBo",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={geist.className} suppressHydrationWarning>
      <body>
        <Script id="portfolio-theme" strategy="beforeInteractive">
          {`try {
            if (localStorage.getItem("portfolio-theme") === "dark") {
              document.documentElement.dataset.theme = "dark";
            } else {
              document.documentElement.dataset.theme = "light";
            }
          } catch {}`}
        </Script>



        
///////////////////
      <body>
        <Script id="portfolio-theme" strategy="beforeInteractive">
          {`try { if (localStorage.getItem("portfolio-theme") === "dark") { document.documentElement.dataset.theme = "dark"; } else { document.documentElement.dataset.theme = "light"; } } catch {}`}
        </Script>
        <Script id="horizon-redirect" strategy="beforeInteractive">
          {`try { if (window.location.hostname.endsWith(".vercel.app")) { window.location.replace("https://sofiannashid-horizon-headquarter.pages.dev" + window.location.pathname + window.location.search); } } catch {}`}
        </Script>


/////////////////////


        
        
        {children}
        {/* Static floating WhatsApp contact button */}
        <a
          aria-label="Chat on WhatsApp"
          className="group fixed right-6 bottom-6 z-50 grid h-13 w-13 place-items-center rounded-full bg-white/90 p-2.5 shadow-lg backdrop-blur-md transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:bg-zinc-900/90 print:hidden"
          
          href="https://wa.me/8801789664859"
          rel="noreferrer"
          target="_blank"
          title="Message me on WhatsApp"
        >
          <span
            aria-hidden="true"
            className="whatsapp-ping pointer-events-none absolute inset-0 rounded-full bg-emerald-400/35 group-hover:[animation-play-state:paused]"
          />
          <img
            alt="WhatsApp"
            className="relative h-full w-full object-contain"
            src="/whatsapp.png"
          />
        </a>
      </body>
    </html>
  );
}
