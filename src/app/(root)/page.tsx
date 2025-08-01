import playVideo from "@/../public/assets/icons/video-icon.svg";
import Image from 'next/image';
import AboutSection from "@/component/AboutSection";
import CategorySection from "@/component/CategorySection";
import VlogSection from "@/component/VlogSection";
import BuildingSection from "@/component/buildingSection";
import ContactSection from "@/component/ContactSection";

export default function Home() {
    return (
        <div className="w-[100vh] z-0">
            <div className="w-[100vw] h-[100vh] bg-[#000000] flex justify-center items-center">
                <Image src={playVideo}
                       alt="play video icons"
                       width={70}
                       height={70}/>
            </div>
            <main className="container w-[100vw]">
                <AboutSection/>
                <CategorySection/>
                <VlogSection/>
                <BuildingSection/>
                <ContactSection/>
            </main>
        </div>
    );
}
