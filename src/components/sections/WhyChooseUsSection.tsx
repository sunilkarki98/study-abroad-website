import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const reasons = [
    {
        id: "expert-guidance",
        title: "Expert Guidance for All Programs",
        description: "Comprehensive support for undergraduate, graduate, and professional programs tailored to your academic goals.",
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
            </svg>
        ),
        isFullWidth: false,
    },
    {
        id: "global-network",
        title: "Global University Network",
        description: "Access to top universities in the USA, UK, Australia, Canada, Japan, and Europe with partnership benefits.",
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        isFullWidth: false,
    },
    {
        id: "visa-expertise",
        title: "Visa & Documentation Expertise",
        description: "Complete visa counselling and documentation assistance with high success rates across all destinations.",
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        isFullWidth: false,
    },
    {
        id: "personalized-selection",
        title: "Personalized University Selection",
        description: "Customized university matching based on your academic profile, career goals, and budget requirements.",
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
            </svg>
        ),
        isFullWidth: false,
    },
    {
        id: "test-prep",
        title: "Comprehensive Test Preparation",
        description: "Expert coaching for IELTS, TOEFL, PTE, SAT, GRE, and GMAT with proven success strategies.",
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        isFullWidth: false,
    },
    {
        id: "financial-support",
        title: "Scholarship & Financial Support",
        description: "Guidance on scholarship opportunities and financial planning to make your education affordable.",
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        isFullWidth: false,
    },
    {
        id: "post-arrival",
        title: "Post-Arrival Assistance",
        description: "Comprehensive support including accommodation help, airport pickup, orientation, and settling-in assistance in your chosen country.",
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
        isFullWidth: true,
    },
];

export default function WhyChooseUsSection() {
    return (
        <section className="bg-white py-16 md:py-20">
            <Container>
                <SectionHeader
                    label="Why Choose Us"
                    heading="Why Choose Alfa Beta as Your Study Abroad Consultancy?"
                    description="With decades of experience and a proven track record, we provide comprehensive support at every step of your study abroad journey."
                    withLines
                    centered
                />

                <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
                    {reasons.map((reason) => {
                        // Apply special styling for the full-width item
                        const isSpecial = reason.isFullWidth;
                        const colSpanClass = isSpecial ? "md:col-span-2" : "";
                        const borderColorClass = isSpecial ? "border-brand-orange" : "border-cyan-400";
                        const iconBgClass = isSpecial ? "bg-brand-orange" : "bg-brand-blue";
                        const titleColorClass = isSpecial ? "text-brand-orange" : "text-brand-blue";

                        return (
                            <div
                                key={reason.id}
                                className={`flex items-start gap-4 rounded-r-md rounded-l-sm bg-[#fafbfc] p-6 shadow-sm border-l-4 ${borderColorClass} transition-shadow hover:shadow-md ${colSpanClass}`}
                            >
                                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-white ${iconBgClass}`}>
                                    {reason.icon}
                                </div>
                                <div>
                                    <h3 className={`mb-2 text-[17px] font-semibold ${titleColorClass}`}>
                                        {reason.title}
                                    </h3>
                                    <p className="text-[14px] leading-relaxed text-gray-600">
                                        {reason.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
