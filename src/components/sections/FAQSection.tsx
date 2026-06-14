import { useState } from "react";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const FAQS = [
    {
        id: "what-does",
        question: "What does a study abroad consultancy do?",
        answer: "A study abroad consultancy guides students through the entire overseas education process, including course selection, university applications, test preparation, documentation, and visa support, ensuring a smooth and informed study-abroad journey.",
    },
    {
        id: "countries",
        question: "Which countries can we help you apply to?",
        answer: "We assist students in applying to top universities in the USA, UK, Australia, Canada, and other popular study destinations across Europe and Asia through our global university network.",
    },
    {
        id: "scholarships",
        question: "Do you help with scholarships and financial planning?",
        answer: "Yes, we help students identify scholarship opportunities, understand tuition and living costs, and plan finances effectively to make studying abroad more affordable.",
    },
    {
        id: "how-long",
        question: "How long does the study-abroad process take?",
        answer: "The study-abroad process typically takes 6 to 12 months, depending on the country, university intake, entrance requirements, and visa processing timelines.",
    },
    {
        id: "ielts",
        question: "Do I need IELTS or TOEFL to study abroad?",
        answer: "Most universities require proof of English proficiency such as IELTS or TOEFL. However, requirements vary by country and institution, and some universities offer alternatives or waivers.",
    },
    {
        id: "cost",
        question: "How much do your counselling services cost?",
        answer: "Counselling costs vary based on services and destination. We offer transparent guidance and will explain any applicable fees clearly during the initial consultation.",
    },
];

export default function FAQSection() {
    const [openId, setOpenId] = useState<string | null>(null);

    const toggle = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="bg-white py-16 md:py-20">
            <Container>
                <SectionHeader
                    label="FAQ"
                    heading="Have Questions? We Have Answers"
                    description="Find answers to common questions about studying abroad and our consultancy services."
                    withLines
                    centered
                />

                <div className="mx-auto max-w-3xl space-y-4">
                    {FAQS.map((faq) => {
                        const isOpen = openId === faq.id;

                        return (
                            <div
                                key={faq.id}
                                className={`overflow-hidden rounded-xl border transition-colors ${
                                    isOpen
                                        ? "border-brand-blue/30 bg-brand-blue/5"
                                        : "border-gray-200 bg-white"
                                }`}
                            >
                                <button
                                    onClick={() => toggle(faq.id)}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                                >
                                    <span className={`text-[15px] font-semibold transition-colors ${
                                        isOpen ? "text-brand-blue" : "text-gray-900"
                                    }`}>
                                        {faq.question}
                                    </span>
                                    <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-all ${
                                        isOpen
                                            ? "bg-brand-blue text-white rotate-180"
                                            : "bg-gray-100 text-gray-500"
                                    }`}>
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </span>
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ease-in-out ${
                                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-6 pb-5 text-[14px] leading-[1.8] text-gray-600">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
