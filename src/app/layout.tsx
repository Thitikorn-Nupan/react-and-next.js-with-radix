import {Inter} from 'next/font/google'
import {Theme} from "@radix-ui/themes";
import React from "react";
import {MenubarComponent} from "@/components/menubar/MenubarComponent";
import './globals.css'
import "@radix-ui/themes/styles.css";

const inter = Inter({subsets: ['latin']})
export default function RootLayout({children,}: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body className={inter.className}>
        <MenubarComponent/> {/* mange render as dirs */}
        <Theme scaling="95%"> {/* Theme should be inside body */}
          {children} {/* display dir */}
        </Theme>
        </body>
        </html>
    )
}
