import "./globals.css";

export const metadata = {
  title: "Abu Sofian Nashid — Software Engineer",
  description:
    "Portfolio of Abu Sofian Nashid, a software engineer working across full-stack development, mobile apps, AI tooling, and IoT.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
