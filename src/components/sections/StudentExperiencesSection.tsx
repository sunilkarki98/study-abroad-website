import { useRef, useState } from "react";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const EXPERIENCES = [
    {
        id: "kamrendra",
        name: "Kamrendra Kumar Shah",
        thumbnail: "/experiences/thumb-1.jpg", // Replace with actual path
    },
    {
        id: "seema",
        name: "Seema Bantawa Rai",
        thumbnail: "/experiences/thumb-2.jpg",
    },
    {
        id: "anjanee",
        name: "Anjanee Shah",
        thumbnail: "/experiences/thumb-3.jpg",
    },
    {
        id: "rachel",
        name: "Rachel",
        thumbnail: "/experiences/thumb-4.jpg",
    },
    {
        id: "student5",
        name: "Student 5",
        thumbnail: "/experiences/thumb-5.jpg",
    },
];

export default function StudentExperiencesSection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(2); // Start with middle card active

    const handleScroll = () => {
        if (!scrollContainerRef.current) return;
        
        const container = scrollContainerRef.current;
        const scrollPosition = container.scrollLeft;
        // Calculate dynamic card width based on screen size (approximate for snapping calculation)
        const cardWidth = container.offsetWidth > 1024 ? (window.innerWidth * 0.23) : (container.offsetWidth > 640 ? (window.innerWidth * 0.45) : (window.innerWidth * 0.75));
        
        const newIndex = Math.round(scrollPosition / cardWidth);
        if (newIndex !== activeIndex && newIndex >= 0 && newIndex < EXPERIENCES.length) {
            setActiveIndex(newIndex);
        }
    };

    const scrollTo = (index: number) => {
        if (!scrollContainerRef.current) return;
        const container = scrollContainerRef.current;
        const cardWidth = container.offsetWidth > 1024 ? (window.innerWidth * 0.23) : (container.offsetWidth > 640 ? (window.innerWidth * 0.45) : (window.innerWidth * 0.75));
        
        container.scrollTo({
            left: index * cardWidth,
            behavior: "smooth"
        });
        setActiveIndex(index);
    };

    return (
        <section className="relative overflow-hidden bg-brand-blue py-16 md:py-20">
            {/* Background Decorative Silhouettes */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-64 bg-[url('/city-silhouette.png')] bg-contain bg-bottom bg-no-repeat opacity-10" />

            <Container className="relative z-10">
                <SectionHeader
                    label="Students Experiences"
                    heading="Our students recount their experiences"
                    withLines
                    centered
                    theme="dark"
                />
            </Container>

            {/* Full Width Carousel Container */}
            <div className="relative z-10 mt-4 w-full overflow-hidden">
                {/* Blue padding overlays on edges */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[7vw] bg-brand-blue" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[7vw] bg-brand-blue" />

                <div 
                    ref={scrollContainerRef}
                    onScroll={handleScroll}
                    className="flex snap-x snap-mandatory gap-[2vw] overflow-x-auto pb-10 pt-4 scrollbar-hide lg:justify-center lg:overflow-visible lg:snap-none"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {EXPERIENCES.map((exp, index) => (
                        <div 
                            key={exp.id}
                            className="relative aspect-[4/3] w-[70vw] shrink-0 snap-center overflow-hidden rounded-md bg-white shadow-md sm:w-[40vw] lg:w-[22vw]"
                            onClick={() => scrollTo(index)}
                        >
                            {/* Thumbnail Image */}
                            <img 
                                src={exp.thumbnail} 
                                alt={`Success story of ${exp.name}`}
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = "none";
                                    target.parentElement!.innerHTML = `
                                        <div class="flex h-full w-full flex-col items-center justify-center bg-gray-100 p-6 text-center">
                                            <p class="mb-2 text-sm font-semibold text-brand-blue">The success story of...</p>
                                            <h3 class="text-xl font-bold uppercase text-brand-blue">${exp.name}</h3>
                                        </div>
                                    `;
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* Pagination Dots */}
                <div className="relative z-30 flex justify-center gap-3 pb-2">
                    {EXPERIENCES.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => scrollTo(index)}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                                index === activeIndex 
                                ? "w-8 bg-brand-orange" 
                                : "w-2.5 bg-white/30 hover:bg-white/50"
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
