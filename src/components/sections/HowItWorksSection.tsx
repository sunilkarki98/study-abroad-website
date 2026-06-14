import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const STEPS = [
    {
        id: "counselling",
        step: "Step 1",
        title: "Free Counselling Session",
        description:
            "Understand your goals, background, and course preferences to create a personalized roadmap for your study abroad journey.",
        color: "bg-[#1e3a8a]",
        icon: (
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72l5 2.73 5-2.73v3.72z" />
            </svg>
        ),
    },
    {
        id: "shortlisting",
        step: "Step 2",
        title: "University Shortlisting",
        description:
            "We match your profile with suitable universities and countries based on your academic background, budget, and career goals.",
        color: "bg-[#ea580c]",
        icon: (
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
        ),
    },
    {
        id: "application",
        step: "Step 3",
        title: "Application & Documentation Support",
        description:
            "Complete assistance with SOPs, LORs, application forms, and all required documents to strengthen your application.",
        color: "bg-[#9333ea]",
        icon: (
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
    },
    {
        id: "visa",
        step: "Step 4",
        title: "Visa & Pre-Departure Guidance",
        description:
            "Mock visa interviews, thorough document checks, and complete travel support to ensure a smooth departure.",
        color: "bg-[#0ea5e9]",
        icon: (
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
        ),
    },
];

export default function HowItWorksSection() {
    return (
        <section className="bg-[#f4f5f9] py-16 md:py-20">
            <Container>
                <SectionHeader
                    label="How We Help You"
                    heading="How Our Study Abroad Consultancy Works"
                    description="Our consultancy makes the study-abroad process simple and structured. Here's how we support you step by step."
                    withLines
                    centered
                />

                {/* 2x2 Grid */}
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
                    {STEPS.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-6 rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
                        >
                            {/* Left Badge */}
                            <div className="flex-shrink-0">
                                <span className={`inline-flex items-center justify-center rounded-full ${item.color} px-4 py-1.5 text-[13px] font-bold text-white`}>
                                    {item.step}
                                </span>
                            </div>

                            {/* Right Content */}
                            <div className="flex flex-col">
                                <div className="mb-2 flex items-center gap-3">
                                    {/* Small colored circle icon */}
                                    <div className={`flex h-6 w-6 items-center justify-center rounded-full ${item.color} text-white flex-shrink-0`}>
                                        {item.icon}
                                    </div>
                                    <h3 className="text-[15px] font-semibold text-gray-900">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-[13px] leading-relaxed text-gray-500 pr-4">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="mt-14 text-center">
                    <a
                        href="#"
                        className="inline-flex items-center justify-center rounded-lg bg-[#1e3a8a] px-8 py-3.5 text-[13px] font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#152960]"
                    >
                        Get Started Today
                    </a>
                </div>
            </Container>
        </section>
    );
}
