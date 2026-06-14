import Container from "../ui/Container";

const PARTNERS = [
    { id: 1, name: "University of Sydney", logo: "" },
    { id: 2, name: "Texas A&M University", logo: "" },
    { id: 3, name: "University of Oxford", logo: "" },
    { id: 4, name: "University of Toronto", logo: "" },
    { id: 5, name: "Monash University", logo: "" },
    { id: 6, name: "NYU", logo: "" },
    { id: 7, name: "UCL", logo: "" },
    { id: 8, name: "University of Melbourne", logo: "" },
];

export default function UniversityPartnersSection() {
    // Duplicate the partners array for a seamless infinite loop
    const marqueeItems = [...PARTNERS, ...PARTNERS];

    return (
        <section className="bg-white py-16 md:py-20 overflow-hidden border-t border-gray-100">
            <Container>
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end mb-12">
                    <div>
                        <span className="text-[14px] font-semibold tracking-wider text-brand-orange uppercase">
                            Our University Partners
                        </span>
                        <h2 className="mt-2 text-[26px] font-bold text-gray-900 md:text-[30px]">
                            Trusted by leading institutions worldwide
                        </h2>
                    </div>
                    
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 rounded-full border-2 border-brand-blue px-6 py-2.5 text-[14px] font-semibold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
                    >
                        View All Partners
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </a>
                </div>
            </Container>

            {/* Scrolling Marquee */}
            <div className="relative mt-8 flex w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-[100px] before:bg-gradient-to-r before:from-white before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-[100px] after:bg-gradient-to-l after:from-white after:to-transparent">
                <div className="flex w-max animate-[marquee_30s_linear_infinite] items-center gap-8 px-4 hover:[animation-play-state:paused]">
                    {marqueeItems.map((partner, index) => (
                        <div
                            key={`${partner.id}-${index}`}
                            className="flex h-[100px] w-[200px] flex-shrink-0 items-center justify-center rounded-xl bg-gray-50 border border-gray-100 p-6 grayscale transition-all duration-300 hover:grayscale-0 hover:shadow-md cursor-pointer"
                        >
                            {partner.logo ? (
                                <img
                                    src={partner.logo}
                                    alt={partner.name}
                                    className="max-h-full max-w-full object-contain"
                                />
                            ) : (
                                <span className="text-center text-[15px] font-semibold text-gray-400">
                                    {partner.name}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </section>
    );
}
