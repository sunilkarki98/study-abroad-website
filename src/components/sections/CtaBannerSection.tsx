import Container from "../ui/Container";

export default function CtaBannerSection() {
    return (
        <section className="relative overflow-hidden bg-brand-blue py-14">
            {/* Background Pattern Elements */}
            <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-white/10 to-transparent" />
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute -bottom-20 right-20 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl" />

            <Container className="relative z-10">
                <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                    <div className="max-w-2xl text-center md:text-left">
                        <h2 className="mb-3 text-[22px] font-semibold text-white md:text-[28px]">
                            Ready to start your journey?
                        </h2>
                        <p className="text-[15px] leading-relaxed text-white/90">
                            Get expert advice on choosing education institutes, addressing the admissions process, scholarships, etc.
                        </p>
                    </div>

                    <div className="flex-shrink-0">
                        <a
                            href="#"
                            className="group inline-flex items-center gap-2 rounded-full bg-brand-orange px-8 py-3.5 text-[15px] font-bold text-white shadow-lg transition-all hover:bg-[#cc5508] hover:shadow-xl hover:ring-2 hover:ring-white/50"
                        >
                            Get Consulted Now
                            <svg 
                                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor" 
                                strokeWidth={2.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </Container>
        </section>
    );
}
