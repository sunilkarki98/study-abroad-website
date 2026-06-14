import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const SERVICES = [
    {
        id: "flight",
        title: "Flight",
        description: "Domestic & International Tickets",
        href: "https://sastotickets.com/",
        image: "/services/flight.png", // Replace with your illustration
    },
    {
        id: "rooms",
        title: "Rooms",
        description: "Domestic & International Hotels",
        href: "https://rooms.sastotickets.com/",
        image: "/services/rooms.png",
    },
    {
        id: "forex",
        title: "Forex",
        description: "Purchase of Foreign Currency",
        href: "https://fcy.sastotickets.com/",
        image: "/services/forex.png",
    },
];

export default function LowestRateSection() {
    return (
        <section className="bg-[#f4f5f9] py-16 md:py-20">
            <Container>
                <SectionHeader
                    label="Essential Services"
                    heading="Get The Lowest Rate"
                    withLines
                    centered
                />

                <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
                    {SERVICES.map((service) => (
                        <a
                            key={service.id}
                            href={service.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex flex-col items-center overflow-hidden rounded-xl bg-white px-6 pb-8 pt-6 text-center shadow-sm transition-shadow hover:shadow-md"
                        >
                            {/* Card Content — blurs on hover */}
                            <div className="transition-all duration-300 group-hover:blur-sm group-hover:opacity-60">
                                {/* Illustration */}
                                <div className="mb-5 flex h-36 w-36 items-center justify-center mx-auto">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="h-full w-full object-contain"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.style.display = "none";
                                            target.parentElement!.innerHTML = `
                                                <div class="flex h-full w-full items-center justify-center rounded-full bg-brand-blue/10">
                                                    <span class="text-3xl font-bold text-brand-blue">${service.title[0]}</span>
                                                </div>
                                            `;
                                        }}
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="mb-1 text-[20px] font-medium text-gray-900">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-[16px] text-gray-800">
                                    {service.description}
                                </p>
                            </div>

                            {/* Hover Arrow Overlay */}
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-orange shadow-lg">
                                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </Container>
        </section>
    );
}
