import React from 'react';
import Layout from '@/components/Layout';
import HeroSection from '@/components/sections/HeroSection';
import EscapeTimelineSection from '@/components/sections/EscapeTimelineSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTASection from '@/components/sections/CTASection';

const HomePage: React.FC = () => {
  return (
    <Layout
      title="Idunworks - Built by Corporate Refugees for Rebels Who Ship"
      description="Remember when coding was fun? We do. We're ex-corporate developers who escaped the enterprise lock-in hellscape to build tools that actually work. No committees, no BS, just code."
    >
      <div className="overflow-hidden">
        <HeroSection />
        <EscapeTimelineSection />
        <FeaturesSection />
        <CapabilitiesSection />
        <TestimonialsSection />
        <CTASection />
      </div>
    </Layout>
  );
};

export default HomePage;