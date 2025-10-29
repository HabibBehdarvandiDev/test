"use client";
import { Button } from "../../button";
import { NavigationLinks } from "@/config/navigation";
import { SearchIcon, UserCircle2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./mobile-menu";

export default function MainHeader() {
    const path = usePathname();
    return (
        <header className="flex justify-between align-middle items-center p-5  container mx-auto">
            <div className="flex items-center justify-around gap-2">
                <div className="block lg:hidden">
                    <MobileMenu />
                </div>
                <Button variant={"secondary"} asChild>
                    <Link href={"/"}>Logo</Link>
                </Button>
            </div>
            <nav className="lg:flex hidden space-x-6 ">
                {NavigationLinks.map((link, idx) => {
                    const isActive = path === link.href;
                    return (
                        <Link
                            key={idx}
                            href={link.href}
                            className={` ${
                                isActive
                                    ? "text-foreground font-semibold"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="flex justify-around items-center gap-2">
                <Button variant={"outline"} size={"icon-lg"}>
                    <SearchIcon size={22} />
                </Button>
                <Button variant={"outline"} size={"icon-lg"}>
                    <UserCircle2 size={22} />
                </Button>
            </div>
        </header>
    );
}
