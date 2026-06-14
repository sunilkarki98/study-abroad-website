import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const services = [
    {
        title: "Study Abroad",
        description:
            "Study Abroad - Start your journey with EduService. Embark on a transformative journey with EduService Nepal's Study Abroad services. As the leading overseas education consultancy in Nepal, we guide you to...",
        icon: (
            <svg viewBox="0 0 56 56" fill="none" className="h-14 w-14 flex-shrink-0">
                {/* Globe */}
                <circle cx="22" cy="30" r="16" fill="var(--color-brand-orange)" opacity="0.15" />
                <circle cx="22" cy="30" r="14" stroke="var(--color-brand-orange)" strokeWidth="1.5" fill="none" />
                <ellipse cx="22" cy="30" rx="7" ry="14" stroke="var(--color-brand-orange)" strokeWidth="1.5" fill="none" />
                <line x1="8" y1="30" x2="36" y2="30" stroke="var(--color-brand-orange)" strokeWidth="1.5" />
                <line x1="10" y1="23" x2="34" y2="23" stroke="var(--color-brand-orange)" strokeWidth="1.5" />
                <line x1="10" y1="37" x2="34" y2="37" stroke="var(--color-brand-orange)" strokeWidth="1.5" />
                {/* Graduation cap */}
                <circle cx="38" cy="16" r="7" fill="var(--color-brand-orange)" />
                <polygon points="38,10 46,14 38,18 30,14" fill="white" />
                <rect x="37" y="18" width="2" height="4" fill="white" />
                <circle cx="38" cy="23" r="1.5" fill="white" />
                <line x1="44" y1="14" x2="44" y2="20" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        title: "Mock Test",
        description:
            "Elevate Your Test Preparation Journey with EduService's Comprehensive Programs. Are you gearing up for the IELTS, TOEFL, SAT, or PTE exams? At EduService, we understand the importance of thorough preparatio...",
        icon: (
            <svg viewBox="0 0 56 56" fill="none" className="h-14 w-14 flex-shrink-0">
                {/* Clipboard */}
                <rect x="12" y="10" width="28" height="36" rx="3" fill="var(--color-brand-orange)" opacity="0.1" stroke="var(--color-brand-orange)" strokeWidth="1.5" />
                <rect x="20" y="7" width="12" height="6" rx="2" fill="var(--color-brand-orange)" />
                {/* Checklist lines */}
                <rect x="17" y="20" width="5" height="5" rx="1" fill="var(--color-brand-orange)" opacity="0.8" />
                <line x1="25" y1="22" x2="34" y2="22" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="17" y="29" width="5" height="5" rx="1" fill="var(--color-brand-orange)" opacity="0.8" />
                <line x1="25" y1="31" x2="34" y2="31" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="17" y="38" width="5" height="5" rx="1" fill="none" stroke="var(--color-brand-orange)" strokeWidth="1" />
                <line x1="25" y1="40" x2="34" y2="40" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" />
                {/* Pencil */}
                <rect x="38" y="32" width="5" height="14" rx="1" transform="rotate(-45 38 32)" fill="var(--color-brand-orange)" />
                <polygon points="43,44 46,50 40,47" fill="var(--color-brand-orange)" />
            </svg>
        ),
    },
    {
        title: "Test Preparation",
        description:
            "Unlock your full potential with EduService's Test Preparation courses, designed to elevate your performance in standardized tests. Our meticulously crafted programs cover a spectrum of exams, including...",
        icon: (
            <svg viewBox="0 0 56 56" fill="none" className="h-14 w-14 flex-shrink-0">
                {/* Person sitting */}
                <circle cx="28" cy="14" r="7" fill="var(--color-brand-orange)" />
                {/* Body */}
                <path d="M18 28 C18 21 22 19 28 19 C34 19 38 21 38 28 L36 40 L20 40 Z" fill="var(--color-brand-orange)" opacity="0.85" />
                {/* Book/desk */}
                <rect x="14" y="38" width="28" height="4" rx="2" fill="var(--color-brand-orange)" opacity="0.6" />
                <rect x="18" y="30" width="8" height="10" rx="1" fill="white" opacity="0.4" />
                <rect x="30" y="30" width="8" height="10" rx="1" fill="white" opacity="0.4" />
                {/* Clock top right */}
                <circle cx="44" cy="12" r="8" fill="var(--color-brand-orange)" />
                <circle cx="44" cy="12" r="6" fill="white" opacity="0.2" stroke="white" strokeWidth="1" />
                <line x1="44" y1="9" x2="44" y2="12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="44" y1="12" x2="47" y2="14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        title: "Test Registration",
        description:
            "Take the first step toward your global academic goals with EduService, the leading name in international exam management in Nepal. As the pioneer official PTE-A test center and a premier authorized ven...",
        icon: (
            <svg viewBox="0 0 56 56" fill="none" className="h-14 w-14 flex-shrink-0">
                {/* Clipboard */}
                <rect x="10" y="8" width="30" height="40" rx="3" fill="var(--color-brand-orange)" opacity="0.1" stroke="var(--color-brand-orange)" strokeWidth="1.5" />
                <rect x="18" y="5" width="14" height="7" rx="2" fill="var(--color-brand-orange)" />
                {/* Lines */}
                <line x1="16" y1="22" x2="34" y2="22" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="29" x2="34" y2="29" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="36" x2="26" y2="36" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" />
                {/* Pencil */}
                <rect x="32" y="34" width="4" height="12" rx="1" transform="rotate(-40 32 34)" fill="var(--color-brand-orange)" />
                <polygon points="38,45 41,50 35,49" fill="var(--color-brand-orange)" />
                <line x1="33" y1="35" x2="36" y2="32" stroke="var(--color-brand-orange)" strokeWidth="1" />
            </svg>
        ),
    },
];

export default function StudentServices() {
    return (
        <section className="bg-[#f4f5f9] py-16 md:py-20">
            <Container>
                {/* Section Header */}
                <SectionHeader
                    label="Student Services"
                    heading="Wide Range of Services"
                    withLines
                    centered
                />
                {/* Service Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="flex flex-col rounded-xl bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-lg"
                        >
                            {/* Icon + Title row */}
                            <div className="mb-5 flex items-center gap-4">
                                {service.icon}
                                <h3 className="text-[20px] font-normal leading-snug text-gray-900">
                                    {service.title}
                                </h3>
                            </div>

                            {/* Divider */}
                            <div className="mb-4 h-px bg-gray-100" />

                            {/* Description */}
                            <p className="mb-5 flex-1 text-[15px] leading-[1.75] text-gray-800">
                                {service.description}
                            </p>

                            {/* Learn More */}
                            <a
                                href="#"
                                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-blue transition-all hover:gap-3"
                            >
                                Learn More
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                            </a>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}