export default function Footer() {
    return (
        <footer className="relative bg-brand-blue text-white overflow-hidden">
            {/* Background Map/Monuments Placeholder (Since we don't have the image file) */}
            <div className="absolute bottom-0 left-0 w-full h-[60%] opacity-20 pointer-events-none bg-[url('/footer-bg.png')] bg-bottom bg-no-repeat bg-contain" />

            <div className="relative z-10 mx-auto max-w-[1360px] px-4 py-14">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {/* Column 1: Brand */}
                    <div>
                        <div className="mb-6 inline-block bg-white px-4 py-2 pr-16" style={{ clipPath: 'polygon(0 0, 88% 0, 100% 100%, 0 100%)' }}>
                            <img
                                src="/logo.png"
                                alt="EduService"
                                className="h-[36px] w-auto text-black"
                            />
                        </div>
                        <p className="mb-6 text-[15px] leading-[1.8] text-white/90">
                            EduService, your premier study abroad
                            partner, is a leading educational
                            consultancy in Nepal, guiding students
                            through the study abroad process.
                        </p>

                        {/* Social Icons */}
                        <div className="mb-8 flex items-center gap-5">
                            {[
                                {
                                    label: "Facebook",
                                    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
                                },
                                {
                                    label: "Instagram",
                                    path: "M16 4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4Zm-4 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm3.5-6a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1Z",
                                },
                                {
                                    label: "LinkedIn",
                                    path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2ZM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
                                },
                                {
                                    label: "Discord",
                                    path: "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
                                },
                                {
                                    label: "X",
                                    path: "M4 4l6.5 8L4 20h2l5.5-6.5L16 20h4l-6.5-8L20 4h-2l-5.5 6.5L8 4H4Z",
                                },
                                {
                                    label: "YouTube",
                                    path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33ZM9.75 15.02V8.48l5.75 3.27-5.75 3.27Z",
                                },
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href="#"
                                    aria-label={social.label}
                                    className="text-white hover:text-white/80 transition-colors"
                                >
                                    <svg
                                        className="h-4 w-4"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d={social.path} />
                                    </svg>
                                </a>
                            ))}
                        </div>

                        <a
                            href="#"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[11px] font-bold tracking-wide text-black transition hover:bg-white/90"
                        >
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 2c-5.523 0-10 4.029-10 9s4.477 9 10 9c1.66 0 3.22-.361 4.593-1.01l4.004 1.334a1 1 0 001.264-1.264l-1.334-4.004C19.361 14.68 20 12.91 20 11c0-4.971-4.477-9-10-9z" clipRule="evenodd" />
                            </svg>
                            AIRC PUBLIC COMMENT
                        </a>
                    </div>

                    {/* Column 2: Quick Links + Support */}
                    <div>
                        <h3 className="text-[17px] tracking-wide">Quick Links</h3>
                        <div className="mt-1 mb-5 h-[3px] w-[36px] bg-brand-orange" />
                        <ul className="mb-8 space-y-3 text-[14px]">
                            {[
                                "Blogs",
                                "Find Universites",
                                "IELTS Score Calculator",
                                "Gpa to Percentage Calculator",
                                "American Vs British words quiz",
                                "Privacy Policy",
                                "Terms & Conditions",
                            ].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-white/90 transition hover:text-white"
                                    >
                                        <span className="text-[10px]">•</span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <h3 className="text-[17px] tracking-wide">Support</h3>
                        <div className="mt-1 mb-5 h-[3px] w-[36px] bg-brand-orange" />
                        <ul className="space-y-3 text-[14px]">
                            {[
                                "SOP Tips",
                                "Vacancies",
                                "Application Resource",
                            ].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-white/90 transition hover:text-white"
                                    >
                                        <span className="text-[10px]">•</span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Authorized Centers */}
                    <div>
                        <h3 className="text-[17px] tracking-wide">Authorized Centers</h3>
                        <div className="mt-1 mb-5 h-[3px] w-[36px] bg-brand-orange" />
                        <ul className="space-y-3 text-[14px]">
                            {[
                                { city: "Boudha", phone: "9801015029" },
                                { city: "Birtamode", phone: "023546408" },
                                { city: "Pokhara", phone: "97761537704" },
                                { city: "Lazimpat", phone: "015970123" },
                                { city: "Itahari", phone: "025590727" },
                                { city: "Biratnagar", phone: "021516177" },
                                { city: "Damak", phone: "023577577" },
                                { city: "Nepalgunj", phone: "081538008" },
                                { city: "Kumaripati", phone: "9709066046" },
                            ].map((center) => (
                                <li
                                    key={center.city}
                                    className="text-white/90"
                                >
                                    {center.city} :{" "}
                                    <a
                                        href={`tel:${center.phone}`}
                                        className="transition hover:text-white"
                                    >
                                        {center.phone}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Head Office */}
                    <div>
                        <h3 className="text-[17px] tracking-wide">Head Office</h3>
                        <div className="mt-1 mb-5 h-[3px] w-[36px] bg-brand-orange" />
                        <ul className="mb-10 space-y-3 text-[14px] text-white/90">
                            <li className="flex items-start gap-2">
                                <svg
                                    className="mt-0.5 h-4 w-4 shrink-0 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                </svg>
                                <div>
                                    Alfa Beta Complex, New Baneshwor<br />
                                    Kathmandu, Nepal
                                </div>
                            </li>
                            <li className="flex items-center gap-2">
                                <svg
                                    className="h-4 w-4 shrink-0 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                                </svg>
                                <a href="tel:015970123" className="transition hover:text-white">
                                    015970123
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <svg
                                    className="h-4 w-4 shrink-0 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                </svg>
                                <a href="mailto:info@alfabetaedu.com" className="transition hover:text-white">
                                    info@alfabetaedu.com
                                </a>
                            </li>
                        </ul>

                        <h3 className="text-[17px] tracking-wide">Ranked Universities</h3>
                        <div className="mt-1 mb-5 h-[3px] w-[36px] bg-brand-orange" />
                        <select className="w-full rounded bg-[#4162a8] px-4 py-2.5 text-[14px] text-white outline-none border-none appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_12px_center] bg-no-repeat pr-8">
                            <option>Select a country</option>
                            <option>USA</option>
                            <option>UK</option>
                            <option>Australia</option>
                            <option>Canada</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative border-t border-white/20 z-20">
                <div className="mx-auto max-w-[1360px] px-4 py-4 text-center text-[14px] text-white">
                    © 2024 Alfa Beta. All Rights Reserved
                </div>
                {/* Back to top button */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="absolute right-6 -top-5 flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-white shadow-lg transition hover:bg-[#cc5508]"
                    aria-label="Back to top"
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                </button>
            </div>
        </footer>
    );
}
