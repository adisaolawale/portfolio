import type { Metadata } from "next";
import localFont from "next/font/local"
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const myFont = localFont({
  src: [
    {
      path: '../public/fonts/Outfit-Medium.ttf',
      style: 'normal'
    },
    {
      path: '../public/fonts/Outfit-Regular.ttf',
      style: 'normal'
    },
  ],
  variable: '--font-myfont'
})




export const metadata: Metadata = {
  title: "Olawale · Backend Engineer & Software Developer",
  description: "Backend engineer, software developer, and founder of Ayeo — building production-grade systems and elegant digital experiences.",
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body className={myFont.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
