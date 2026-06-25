import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import FeaturedCourses from '@/components/sections/FeaturedCourses';
import CategoriesSection from '@/components/sections/CategoriesSection';
import StatsSection from '@/components/sections/StatsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import AIFeaturesSection from '@/components/sections/AIFeaturesSection';
import InstructorsSection from '@/components/sections/InstructorsSection';
import NewsletterSection from '@/components/sections/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <CategoriesSection />
        <FeaturedCourses />
        <HowItWorksSection />
        <AIFeaturesSection />
        <InstructorsSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
