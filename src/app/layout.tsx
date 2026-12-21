import type { ReactNode } from "react";
import { Press_Start_2P } from "next/font/google";
import { Window } from "../components/Window";
import { WindowManagerProvider } from "../components/WindowManager";
import "./globals.css";

export const metadata = {
  title: "C:\\ALAN-ZHANG",
  description: "Alan Zhang's site",
};

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before first paint: mark pages loaded inside a floating window */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if (window.self !== window.top) document.documentElement.dataset.embed = '1';",
          }}
        />
      </head>
      <body className={pixel.className}>
        <WindowManagerProvider>
          <Window>{children}</Window>
        </WindowManagerProvider>
      </body>
    </html>
  );
}
