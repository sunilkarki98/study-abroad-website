import Container from "../ui/Container";

export default function TrustedPartnerSection() {
    return (
        <section className="bg-[#f8f9fb] py-14">
            <Container>
                <div className="flex flex-col md:flex-row items-start gap-8">
                    {/* Icon */}
                    <div className="shrink-0 flex h-[90px] w-[90px] items-center justify-center rounded-full bg-brand-blue shadow-lg">
                        <svg
                            className="h-14 w-14 scale-125 text-dark"
                            fill="white"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                            />
                        </svg>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        <h2 className="mb-4 text-[24px] font-semibold text-brand-orange">
                            Your Trusted Study Abroad Partner
                        </h2>
                        <p className="text-[16px] leading-[1.8] text-gray-700">
                            <strong className="text-black">EduService Global</strong> helps
                            students plan, apply, and succeed in their study-abroad journey.
                            Our consultants guide you through{" "}
                            <a href="#" className="text-brand-orange underline hover:text-[#d05508] transition">
                                university selection
                            </a>
                            ,{" "}
                            <a href="#" className="text-brand-orange underline hover:text-[#d05508] transition">
                                admissions
                            </a>
                            ,{" "}
                            <a href="#" className="text-brand-orange underline hover:text-[#d05508] transition">
                                test preparation
                            </a>
                            ,{" "}
                            <a href="#" className="text-brand-orange underline hover:text-[#d05508] transition">
                                scholarships
                            </a>
                            ,{" "}
                            <a href="#" className="text-brand-orange underline hover:text-[#d05508] transition">
                                visa processing
                            </a>
                            , and{" "}
                            <a href="#" className="text-brand-orange underline hover:text-[#d05508] transition">
                                post-arrival support
                            </a>
                            .
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    );
}
