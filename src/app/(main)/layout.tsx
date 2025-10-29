import MainHeader from "@/components/ui/shared/header/header";
import React from "react";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className="w-dvw h-full flex flex-col items-center justify-start">
            <MainHeader />
            {children}
        </main>
    );
}
