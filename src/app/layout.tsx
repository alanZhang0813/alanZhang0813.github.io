import type { ReactNode } from "react";
import { Press_Start_2P } from "next/font/google";
import { Window } from "../components/Window";
import "./globals.css";

export const metadata = {
  title: "C:\\ALAN",
  description: "Alan Zhang's site",
};

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={pixel.className}>
        <Window>{children}</Window>
      </body>
    </html>
  );
}
