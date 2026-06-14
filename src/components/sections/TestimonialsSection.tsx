import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const TESTIMONIALS = [
    {
        id: "smarika",
        name: "Smarika Chauhan",
        university: "Texas A&M University Texarkana (USA)",
        quote: "My counselor was beneficial during my visa process. He promptly answered all my queries as a student applying for a visa during the pandemic. I was nervous but his positive attitude can instantly put one at ease.",
        image: "/testimonials/student-1.jpg",
    },
    {
        id: "aarju",
        name: "Aarju Karki",
        university: "Southern Illinois University Edwardsville",
        quote: "Thank you for providing me with such a great opportunity to study abroad. I would like to thank the team who was helpful and guided throughout the process. Your service has been amazing so far.",
        image: "/testimonials/student-2.jpg",
    },
    {
        id: "aashish",
        name: "Aashish Poudel",
        university: "Hayes Valdez",
        quote: "I would like to thank the institute and especially Miss. Kritisha Karki for the successful completion of my visa grant process. It was very difficult for me to get an Australian student visa without the cooperation and help of the team. I am very thankful.",
        image: "/testimonials/student-3.jpg",
    },
];

export default function TestimonialsSection() {
    return (
        <section className="bg-white py-16 md:py-20">
            <Container>
                <SectionHeader
                    label="Testimonials"
                    heading="What Our Students Say"
                    description="Get expert advice on choosing education institutes, addressing the admissions process, scholarships, and more."
                    withLines
                    centered
                />

                {/* 3-Column Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {TESTIMONIALS.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="group relative flex flex-col rounded-2xl bg-[#f4f5f9] p-8 shadow-sm transition-shadow hover:shadow-md"
                        >
                            {/* Quote Icon on Top Right */}
                            <svg className="absolute right-4 top-4 h-8 w-8 rotate-180 text-brand-blue/10" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10H0z" />
                            </svg>

                            {/* Author Info */}
                            <div className="relative z-10 mb-3 flex items-center gap-4">
                                <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-brand-blue/10 ring-2 ring-brand-blue/20">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="h-full w-full object-cover"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.style.display = "none";
                                            target.parentElement!.innerHTML = `<span class="flex h-full w-full items-center justify-center text-sm font-semibold text-brand-blue">${testimonial.name.split(" ").map(n => n[0]).join("")}</span>`;
                                        }}
                                    />
                                </div>
                                <div className="pr-10"> {/* Padding to avoid overlapping quote icon */}
                                    <h4 className="text-[16px] font-semibold text-gray-900">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-[12px] text-brand-orange">
                                        {testimonial.university}
                                    </p>
                                </div>
                            </div>

                            {/* 5 Star Rating */}
                            <div className="relative z-10 mb-4 flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg key={star} className="h-4 w-4 text-[#FFB800]" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Quote Text */}
                            <p className="relative z-10 flex-1 text-[14px] leading-[1.8] text-gray-600">
                                "{testimonial.quote}"
                            </p>
                        </div>
                    ))}
                </div>

            </Container>
        </section>
    );
}
