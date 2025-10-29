import MainHeader from "@/components/ui/shared/header/header";
import React from "react";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className="w-dvw h-dvh overflow-clip container mx-auto flex flex-col">
            <MainHeader />
            {children}
        </main>
    );
}
