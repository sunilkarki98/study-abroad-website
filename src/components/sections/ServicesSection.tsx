import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const EDGE_ITEMS = [
    {
        title: "Global Company",
        description: "With officers all over Nepal and Australia",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <circle cx="40" cy="40" r="28" />
                <ellipse cx="40" cy="40" rx="14" ry="28" />
                <line x1="12" y1="40" x2="68" y2="40" />
                <line x1="14" y1="28" x2="66" y2="28" />
                <line x1="14" y1="52" x2="66" y2="52" />
                <path d="M40 12 Q48 24 48 40 Q48 56 40 68" strokeDasharray="3 2" />
                <path d="M58 20 Q52 28 54 36" strokeLinecap="round" />
                <path d="M56 36 L54 36 L54 42" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        title: "Exposure of our Team",
        description: "Studied, Travelled Oversea",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <circle cx="38" cy="40" r="26" />
                <path d="M38 14 Q50 24 50 40 Q50 56 38 66" />
                <line x1="12" y1="40" x2="64" y2="40" />
                <line x1="14" y1="29" x2="62" y2="29" />
                <line x1="14" y1="51" x2="62" y2="51" />
                <path d="M58 18 C62 14 68 16 66 22 C70 20 72 26 68 28 L58 28 Z" strokeLinejoin="round" />
                <line x1="62" y1="28" x2="62" y2="34" strokeDasharray="2 2" />
            </svg>
        ),
    },
    {
        title: "Certifications",
        description: "Including USATC, QEAC, British Council, CELTA",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <rect x="18" y="12" width="36" height="46" rx="3" />
                <line x1="26" y1="26" x2="46" y2="26" />
                <line x1="26" y1="33" x2="46" y2="33" />
                <line x1="26" y1="40" x2="38" y2="40" />
                <circle cx="40" cy="56" r="10" />
                <polyline points="35,56 38,60 46,52" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M32 66 L28 74 L40 70 L52 74 L48 66" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        title: "Location & Infra",
        description: "Strategic locations, library, Mock Test Center",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <path d="M40 14 C30 14 22 22 22 32 C22 46 40 62 40 62 C40 62 58 46 58 32 C58 22 50 14 40 14 Z" />
                <circle cx="40" cy="32" r="8" />
                <line x1="20" y1="68" x2="60" y2="68" />
                <line x1="26" y1="64" x2="26" y2="68" />
                <line x1="54" y1="64" x2="54" y2="68" />
                <path d="M56 44 L62 52 L62 68" strokeLinecap="round" />
                <path d="M24 44 L18 52 L18 68" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        title: "Legacy",
        description: "34 years of proven track record",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <circle cx="40" cy="38" r="22" />
                <circle cx="40" cy="38" r="16" strokeDasharray="3 2" />
                <path d="M40 24 L43 34 L54 34 L45 41 L48 52 L40 45 L32 52 L35 41 L26 34 L37 34 Z" strokeLinejoin="round" />
                <line x1="30" y1="64" x2="50" y2="64" />
                <line x1="34" y1="60" x2="46" y2="60" />
            </svg>
        ),
    },
    {
        title: "One stop solution",
        description: "Test Prep, Study Abroad, Test Registrations, Test Centers",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <circle cx="40" cy="30" r="14" />
                <line x1="40" y1="44" x2="40" y2="54" />
                <path d="M26 54 C26 48 34 46 40 46 C46 46 54 48 54 54" />
                <circle cx="22" cy="30" r="6" strokeDasharray="2 2" />
                <circle cx="58" cy="30" r="6" strokeDasharray="2 2" />
                <line x1="28" y1="30" x2="26" y2="30" />
                <line x1="52" y1="30" x2="54" y2="30" />
                <path d="M16 48 C16 44 20 42 24 44" strokeDasharray="2 2" />
                <path d="M64 48 C64 44 60 42 56 44" strokeDasharray="2 2" />
            </svg>
        ),
    },
    {
        title: "Visa Success Rate",
        description: "Above national average across all destinations",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <rect x="16" y="24" width="48" height="32" rx="4" />
                <rect x="22" y="30" width="14" height="10" rx="2" />
                <line x1="42" y1="32" x2="56" y2="32" />
                <line x1="42" y1="37" x2="56" y2="37" />
                <line x1="42" y1="42" x2="50" y2="42" />
                <path d="M28 48 L32 44 L36 46 L42 40" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 56 L16 64 M64 56 L64 64" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        title: "Visionary Leadership",
        description: "Trade Advisor, TCS, Canada, CNI, AAERI Nepal, Member of Australian Embassy Business Advisory Group",
        icon: (
            <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" stroke="currentColor" strokeWidth="1.5">
                <circle cx="40" cy="38" r="20" />
                <circle cx="40" cy="38" r="8" />
                <path d="M40 18 L40 10 M40 66 L40 58 M20 38 L12 38 M68 38 L60 38" strokeLinecap="round" />
                <path d="M26 24 L20 18 M54 24 L60 18 M26 52 L20 58 M54 52 L60 58" strokeLinecap="round" />
                <circle cx="40" cy="38" r="3" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
];

export default function EdgeSection() {
    return (
        <section className="bg-[#f4f5f9] py-16 md:py-20">
            <Container>
                {/* Section Header */}
                <SectionHeader
                    label="The EduService Edge"
                    withLines
                    centered
                />

                {/* Grid */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-4">
                    {EDGE_ITEMS.map((item) => (
                        <div key={item.title} className="flex flex-col items-center text-center group">
                            <div className="mb-5 text-brand-blue transition-transform duration-300 group-hover:scale-110">{item.icon}</div>
                            <h3 className="mb-2 text-[17px] font-bold text-gray-900">
                                {item.title}
                            </h3>
                            <p className="text-[13px] leading-[1.7] text-gray-500">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}