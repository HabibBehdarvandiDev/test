import CounselSection from "@/components/ui/main/counsel";
import FAQSection from "@/components/ui/main/faq";
import HeroSection from "@/components/ui/main/hero";
import ObstaclesSection from "@/components/ui/main/obstacles";

export default function Home() {
    return (
        <div className="flex flex-col w-full h-fit mx-auto gap-16">
            <HeroSection />
            <ObstaclesSection />
            <CounselSection />
            <FAQSection />
        </div>
    );
}
