import Container from "../ui/Container";

export default function HeroSection() {
    return (
        <section className="relative h-screen w-full">
            {/* Background Video */}
            <div className="absolute inset-0 overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                    poster="/hero-bg.jpg"
                >
                    {/* Replace this src with your actual video file in the public folder */}
                    <source src="/hero-video.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-white/20" />

            {/* Hero Content */}
            <Container className="relative z-10 h-full">
                <div className="flex h-full items-end pb-[28vh]">
                    <div className="max-w-[700px]">
                        <p className="mb-5 text-[13px] font-medium uppercase tracking-[3px] text-gray-700">
                            TRANSFORMING LIVES
                        </p>

                        <h1 className="text-[34px] font-semibold leading-[1.35] text-black md:text-[40px]">
                            Trusted Study Abroad Consultancy For Admissions, Test Prep & Global University Guidance
                        </h1>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <button className="bg-[#1b2a4a] hover:bg-[#0f1d36] text-white px-7 py-3.5 text-[13px] font-semibold uppercase tracking-wider shadow-md transition">
                                START NOW
                            </button>

                            <button className="bg-brand-orange hover:bg-[#d05508] text-white px-7 py-3.5 text-[13px] font-semibold uppercase tracking-wider shadow-md transition">
                                BOOK FREE ONLINE COUNSELING
                            </button>
                        </div>
                    </div>
                </div>
            </Container>

            {/* Search Bar */}
            <div className="absolute bottom-6 left-1/2 z-20 w-full max-w-4xl -translate-x-1/2 px-6">
                <div className="flex flex-col lg:flex-row bg-white rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.15)]">

                    <select className="flex-1 min-w-0 px-5 py-4 text-[14px] text-gray-500 border-r border-gray-200 outline-none appearance-none bg-white bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23999%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10">
                        <option>Which destination are you looking for?</option>
                    </select>

                    <select className="flex-1 min-w-0 px-5 py-4 text-[14px] text-gray-500 border-r border-gray-200 outline-none appearance-none bg-white bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23999%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10">
                        <option>What level of study are you pursuing?</option>
                    </select>

                    <select className="flex-1 min-w-0 px-5 py-4 text-[14px] text-gray-500 border-r border-gray-200 outline-none appearance-none bg-white bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23999%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10">
                        <option>Which field of study are you looking for?</option>
                    </select>

                    <button className="shrink-0 bg-brand-orange hover:bg-[#d05508] text-white px-8 py-4 font-medium flex items-center justify-center gap-2 transition text-[15px]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
                            />
                        </svg>
                        Search
                    </button>
                </div>
            </div>
        </section>
    );
}