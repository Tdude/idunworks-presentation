import React, { useEffect } from 'react';
import Layout from '@/components/Layout';
import HeroSection from '@/components/sections/HeroSection';
import EscapeTimelineSection from '@/components/sections/EscapeTimelineSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTASection from '@/components/sections/CTASection';

const HomeWildPage: React.FC = () => {
  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains('dark');
    root.classList.add('dark');

    return () => {
      if (!hadDark) {
        root.classList.remove('dark');
      }
    };
  }, []);

  return (
    <Layout
      title="Idunworks (Alt) - Wild, Aesthetic, Slightly Unhinged"
      description="An alternative homepage variant with the same color DNA, but a more artistic form language."
      className="bg-gray-950 font-sans"
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary-500/20 blur-3xl" />
          <div className="absolute top-32 -left-40 h-[420px] w-[420px] rounded-full bg-accent-500/15 blur-3xl" />
          <div className="absolute bottom-0 -right-32 h-[520px] w-[520px] rounded-full bg-primary-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,197,94,0.18),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(34,197,94,0.10),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(34,197,94,0.08),transparent_45%)]" />
          <div className="absolute inset-0 opacity-[0.14] mix-blend-soft-light">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_30%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_70%_10%,rgba(255,255,255,0.10),transparent_22%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.08),transparent_26%)]" />
          </div>
          <div className="absolute inset-0 opacity-[0.10]">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:72px_72px]" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-x-0 top-16 h-32 skew-y-[-6deg] bg-gradient-to-r from-primary-500/10 via-transparent to-accent-500/10" />
          <div className="absolute inset-x-0 top-[520px] h-48 skew-y-[7deg] bg-gradient-to-r from-accent-500/10 via-transparent to-primary-500/10" />
          <div className="pointer-events-none absolute left-10 top-44 h-28 w-28 rotate-12 rounded-3xl border border-primary-500/30 bg-primary-500/10 blur-[0.2px]" />
          <div className="pointer-events-none absolute right-14 top-[680px] h-44 w-44 -rotate-6 rounded-full border border-accent-500/25 bg-accent-500/10 blur-[0.2px]" />

          <div className="[&>section]:relative [&>section]:z-10">
            <div className="relative">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-gray-950 to-transparent" />
              <HeroSection variant="wild" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-950 to-transparent" />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-0 h-px w-[1200px] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
              </div>
              <EscapeTimelineSection variant="wild" />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-10 left-8 h-20 w-20 rotate-12 rounded-2xl border border-primary-500/30 bg-primary-500/10 blur-[0.5px]" />
                <div className="absolute top-6 right-10 h-28 w-28 -rotate-6 rounded-full border border-accent-500/20 bg-accent-500/10 blur-[0.5px]" />
              </div>
              <FeaturesSection variant="wild" />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-gray-950 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />
              </div>
              <CapabilitiesSection variant="wild" />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-0 h-px w-[1200px] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-500/35 to-transparent" />
              </div>
              <TestimonialsSection variant="wild" />
            </div>

            <div className="relative">
              <CTASection variant="wild" />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HomeWildPage;
