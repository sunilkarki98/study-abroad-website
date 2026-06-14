import Container from "../ui/Container";

const SERVICE_TAGS = [
    "University Search",
    "Test Preparation",
    "Documentation",
    "Interview Prep",
    "Visa Support",
] as const;

export default function ComprehensiveServicesSection() {
    return (
        <section className="bg-white py-16 md:py-20">
            <Container>
                <div className="rounded-2xl bg-brand-blue px-6 py-10 md:px-12 md:py-14">
                    <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
                        {/* Icon */}
                        <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-full bg-white md:h-[120px] md:w-[120px]">
                            <svg
                                className="h-12 w-12 text-brand-orange md:h-14 md:w-14"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819"
                                />
                            </svg>
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center md:text-left">
                            <h2 className="mb-4 text-[20px] font-semibold text-white md:text-[30px]">
                                Comprehensive Study Abroad Services
                            </h2>
                            <p className="text-[15px] leading-[1.8] text-white/80 md:text-[16px]">
                                From choosing the right country to securing your
                                student visa, we offer end-to-end study-abroad
                                consulting. Our counsellors help with university
                                search, test prep, documentation, and interview
                                preparation so students feel confident at every
                                step.
                            </p>

                            {/* Divider */}
                            <div className="my-6 h-[1px] w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                            {/* Tags */}
                            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                                {SERVICE_TAGS.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-white/50 px-5 py-2 text-[13px] font-medium text-white transition hover:bg-white/10"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
