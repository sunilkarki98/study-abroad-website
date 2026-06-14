import { useEffect, useState, type ReactNode } from "react";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

interface MainLayoutProps {
    children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Hide topbar once user scrolls past the hero section (100vh)
            const heroHeight = window.innerHeight;
            setScrolled(window.scrollY > heroHeight - 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="relative">
            {/* TopBar — only visible when not scrolled past hero */}
            <div
                className={`fixed top-0 left-0 right-0 z-[60] transition-transform duration-300 ${
                    scrolled ? "-translate-y-full" : "translate-y-0"
                }`}
            >
                <TopBar />
            </div>

            {/* Navbar — slides up to top:0 when topbar hides */}
            <div
                className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
                    scrolled
                        ? "top-0 shadow-md"
                        : "top-[28px]"
                }`}
            >
                <Navbar />
            </div>

            <main>{children}</main>
            <Footer />
        </div>
    );
}