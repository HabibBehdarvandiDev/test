"use client";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MenuIcon } from "lucide-react";
import { Button } from "../../button";
import Link from "next/link";
import { NavigationLinks } from "@/config/navigation";
import { usePathname } from "next/navigation";

export default function MobileMenu() {
    const path = usePathname();
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size={"icon-lg"}>
                    <MenuIcon size={22} />
                </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col flex-1 border-l border-[#c4c4c4] shadow-none">
                <nav className="flex flex-col space-y-3 items-start mt-6 p-5">
                    {NavigationLinks.map((link, idx) => {
                        const isActive = path === link.href;
                        return (
                            <Link
                                key={idx}
                                href={link.href}
                                className={`w-full p-3 rounded-xl ${
                                    isActive
                                        ? "font-semibold bg-primary text-white"
                                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                                }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>
            </SheetContent>
        </Sheet>
    );
}
