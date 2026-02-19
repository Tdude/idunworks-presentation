import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  content: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  companySize: string;
}

interface TestimonialsSectionProps {
  variant?: 'default' | 'wild';
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ variant = 'default' }) => {
  const isWild = variant === 'wild';

  const testimonials: Testimonial[] = [
    {
      content: "Idunworks transformed our entire operation. We've seen a 300% increase in productivity and our team loves the intuitive interface. It's exactly what we needed to scale efficiently.",
      author: "Sarah Chen",
      role: "VP of Operations",
      company: "TechFlow Solutions",
      avatar: "SC",
      rating: 5,
      companySize: "500+ employees"
    },
    {
      content: "The automation features saved us countless hours every week. What used to take our team days now happens automatically. The ROI was evident within the first month of implementation.",
      author: "Marcus Rodriguez",
      role: "CTO",
      company: "DataStream Corp",
      avatar: "MR",
      rating: 5,
      companySize: "1000+ employees"
    },
    {
      content: "Outstanding platform with incredible support. The AI-powered insights help us make better decisions faster. Our revenue grew 45% after implementing their recommendations.",
      author: "Emma Thompson",
      role: "CEO",
      company: "GrowthLabs Inc",
      avatar: "ET",
      rating: 5,
      companySize: "250+ employees"
    },
    {
      content: "Security was our biggest concern, but Idunworks exceeded our expectations. Enterprise-grade features with the simplicity our team needed. Highly recommend for any growing business.",
      author: "David Kim",
      role: "Head of IT",
      company: "SecureBase",
      avatar: "DK",
      rating: 5,
      companySize: "750+ employees"
    },
    {
      content: "The analytics dashboard gives us insights we never had before. Real-time data helps us pivot quickly and stay ahead of market trends. Game-changing platform for data-driven companies.",
      author: "Lisa Wang",
      role: "Data Director",
      company: "InsightPro",
      avatar: "LW",
      rating: 5,
      companySize: "300+ employees"
    },
    {
      content: "Seamless integration with our existing tools. The learning curve was minimal, and our team was productive from day one. Customer support is phenomenal - truly feels like a partnership.",
      author: "James Patterson",
      role: "Operations Manager",
      company: "FlowTech",
      avatar: "JP",
      rating: 5,
      companySize: "150+ employees"
    }
  ];

  return (
    <section className={isWild ? 'section-padding bg-gray-950' : 'section-padding bg-white dark:bg-gray-900'}>
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={isWild ? 'font-display text-4xl sm:text-5xl font-bold text-white mb-6 tracking-[-0.02em]' : 'text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6'}>
            Trusted by
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
              Industry Leaders
            </span>
          </h2>
          <p className={isWild ? 'text-xl text-gray-200/80 leading-relaxed' : 'text-xl text-gray-600 dark:text-gray-300 leading-relaxed'}>
            See what our customers say about transforming their businesses with our platform.
          </p>
        </div>

        {/* Stats Bar */}
        <div className={isWild ? 'flex justify-center items-center space-x-8 mb-16 p-6 rounded-2xl max-w-4xl mx-auto backdrop-blur-sm bg-white/5 border border-white/10' : 'flex justify-center items-center space-x-8 mb-16 p-6 glass-effect rounded-2xl max-w-4xl mx-auto'}>
          <div className="text-center">
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <div className={isWild ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-gray-900 dark:text-white'}>4.9/5</div>
            <div className={isWild ? 'text-sm text-gray-200/60' : 'text-sm text-gray-600 dark:text-gray-400'}>Average Rating</div>
          </div>
          <div className={isWild ? 'w-px h-16 bg-white/10' : 'w-px h-16 bg-gray-200 dark:bg-gray-700'}></div>
          <div className="text-center">
            <div className={isWild ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-gray-900 dark:text-white'}>10,000+</div>
            <div className={isWild ? 'text-sm text-gray-200/60' : 'text-sm text-gray-600 dark:text-gray-400'}>Happy Customers</div>
          </div>
          <div className={isWild ? 'w-px h-16 bg-white/10' : 'w-px h-16 bg-gray-200 dark:bg-gray-700'}></div>
          <div className="text-center">
            <div className={isWild ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-gray-900 dark:text-white'}>50+</div>
            <div className={isWild ? 'text-sm text-gray-200/60' : 'text-sm text-gray-600 dark:text-gray-400'}>Countries</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={
                isWild
                  ? 'relative p-8 rounded-2xl border border-white/10 bg-gray-900/50 hover:bg-gray-900/70 hover:border-primary-500/30 hover:shadow-[0_0_0_1px_rgba(34,197,94,0.18),0_24px_60px_-24px_rgba(0,0,0,0.8)] hover:-translate-y-1 transition-all duration-300 overflow-hidden'
                  : 'relative p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300'
              }
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {isWild && (
                <div className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-soft-light">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:48px_48px]" />
                </div>
              )}

              {/* Quote Icon */}
              <div className="absolute top-4 right-4">
                <Quote className={isWild ? 'w-6 h-6 text-primary-500/60' : 'w-6 h-6 text-primary-300 dark:text-primary-700'} />
              </div>

              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className={isWild ? 'text-gray-200/80 mb-6 leading-relaxed' : 'text-gray-700 dark:text-gray-300 mb-6 leading-relaxed'}>
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className={isWild ? 'font-semibold text-white' : 'font-semibold text-gray-900 dark:text-white'}>
                    {testimonial.author}
                  </div>
                  <div className={isWild ? 'text-sm text-gray-200/60' : 'text-sm text-gray-600 dark:text-gray-400'}>
                    {testimonial.role}
                  </div>
                  <div className="text-sm font-medium text-primary-600 dark:text-primary-400">
                    {testimonial.company}
                  </div>
                  <div className={isWild ? 'text-xs text-gray-200/50' : 'text-xs text-gray-500 dark:text-gray-500'}>
                    {testimonial.companySize}
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className={isWild ? 'absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none' : 'absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/5 to-accent-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none'}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Join thousands of satisfied customers
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Start your free trial today and see why businesses trust us to transform their operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Start Free Trial
              </button>
              <button className="btn-secondary">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;