import "./globals.css";
import Script from "next/script";

// Update these values to change the browser tab title and search description.
export const metadata = {
  title: "Abu Sofian Nashid — Software Engineer",
  description:
    "Portfolio of Abu Sofian Nashid, a software engineer working across full-stack development, mobile apps, AI tooling, and IoT.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <Script id="portfolio-theme" strategy="beforeInteractive">
          {`try {
            if (localStorage.getItem("portfolio-theme") === "light") {
              document.documentElement.dataset.theme = "light";
            }
          } catch {}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
