import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const VazirFont = Vazirmatn({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["arabic"],
});

export const metadata: Metadata = {
    title: "test landin page",
    description: "Created by Habib.dev",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl">
            <body className={`${VazirFont.className} antialiased bg-background overflow-x-clip`}>
                {children}
                <Toaster />
            </body>
        </html>
    );
}
