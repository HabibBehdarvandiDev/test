import CounselSection from "@/components/ui/main/counsel";
import HeroSection from "@/components/ui/main/hero";
import ObstaclesSection from "@/components/ui/main/obstacles";

export default function Home() {
    return (
        <div className="flex flex-col w-full h-fit">
            <HeroSection />
            <ObstaclesSection />
            <CounselSection />
        </div>
    );
}
