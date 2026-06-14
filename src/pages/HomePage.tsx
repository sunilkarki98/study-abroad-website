import MainLayout from "../layouts/MainLayout";
import Hero from "../components/sections/HeroSection";
import TrustedPartner from "../components/sections/TrustedPartnerSection";
import Services from "../components/sections/ServicesSection";
import ComprehensiveServices from "../components/sections/ComprehensiveServicesSection";
import MapBanner from "../components/sections/MapBannerSection";
import StudentService from "../components/sections/StudentServices";
import WhyChooseUs from "../components/sections/WhyChooseUsSection";
import StudentExperiences from "../components/sections/StudentExperiencesSection";
import HowItWorks from "../components/sections/HowItWorksSection";
import Testimonials from "../components/sections/TestimonialsSection";
import CtaBanner from "../components/sections/CtaBannerSection";
import LowestRate from "../components/sections/LowestRateSection";
import UniversityPartners from "../components/sections/UniversityPartnersSection";
import FAQ from "../components/sections/FAQSection";

export default function HomePage() {
    return (
        <MainLayout>
            <Hero />
            <TrustedPartner />
            <StudentService />
            <ComprehensiveServices />
            <MapBanner />
            <Services />
            <WhyChooseUs />
            <StudentExperiences />
            <HowItWorks />
            <Testimonials />
            <CtaBanner />
            <LowestRate />
            <UniversityPartners />
            <FAQ />
        </MainLayout>
    );
}