import React from 'react';
import { 
  Zap, 
  Shield, 
  Globe, 
  BarChart3, 
  Users, 
  Clock,
  Smartphone,
  Cloud,
  Lock
} from 'lucide-react';

interface Feature {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  gradient: string;
}

interface FeaturesSectionProps {
  variant?: 'default' | 'wild';
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ variant = 'default' }) => {
  const features: Feature[] = [
    {
      icon: Zap,
      title: 'Lightning Fast Performance',
      description: 'Optimized for speed with sub-second response times and advanced caching.',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with end-to-end encryption and compliance certifications.',
      gradient: 'from-green-400 to-blue-500'
    },
    {
      icon: Globe,
      title: 'Global Scale',
      description: 'Deployed across 50+ regions worldwide for optimal performance everywhere.',
      gradient: 'from-blue-400 to-purple-500'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Real-time insights and predictive analytics to drive informed decisions.',
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamless collaboration tools with real-time sync and communication.',
      gradient: 'from-pink-400 to-red-500'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Always-on platform with 99.9% uptime guarantee and instant failover.',
      gradient: 'from-indigo-400 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'Mobile First',
      description: 'Native mobile experience with offline capabilities and push notifications.',
      gradient: 'from-cyan-400 to-teal-500'
    },
    {
      icon: Cloud,
      title: 'Cloud Native',
      description: 'Built for the cloud with auto-scaling and microservices architecture.',
      gradient: 'from-teal-400 to-green-500'
    },
    {
      icon: Lock,
      title: 'Privacy Focused',
      description: 'GDPR compliant with zero-knowledge architecture and data sovereignty.',
      gradient: 'from-gray-400 to-gray-600'
    }
  ];

  const isWild = variant === 'wild';

  return (
    <section className={isWild ? 'section-padding bg-gray-950' : 'section-padding bg-white dark:bg-gray-900'}>
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={isWild ? 'font-display text-4xl sm:text-5xl font-bold text-white mb-6 tracking-[-0.02em]' : 'text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6'}>
            Powerful Features for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
              Modern Businesses
            </span>
          </h2>
          <p className={isWild ? 'text-xl text-gray-200/80 leading-relaxed' : 'text-xl text-gray-600 dark:text-gray-300 leading-relaxed'}>
            Everything you need to streamline operations, boost productivity, and scale your business efficiently.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={
                  isWild
                    ? 'group relative p-8 rounded-2xl bg-gray-900/50 hover:bg-gray-900/70 border border-white/10 hover:border-primary-500/30 transition-all duration-300 hover:shadow-[0_0_0_1px_rgba(34,197,94,0.18),0_24px_60px_-24px_rgba(0,0,0,0.8)] hover:-translate-y-1 overflow-hidden'
                    : 'group relative p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1'
                }
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {isWild && (
                  <>
                    <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br from-primary-500/15 to-accent-500/10 blur-2xl" />
                    <div className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-soft-light">
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:48px_48px]" />
                    </div>
                  </>
                )}

                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className={isWild ? 'font-display text-xl font-semibold text-white mb-3 tracking-[-0.01em]' : 'text-xl font-semibold text-gray-900 dark:text-white mb-3'}>
                  {feature.title}
                </h3>
                <p className={isWild ? 'text-gray-200/75 leading-relaxed' : 'text-gray-600 dark:text-gray-300 leading-relaxed'}>
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className={isWild ? 'absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none' : 'absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className={isWild ? 'inline-flex items-center space-x-2 text-sm text-gray-200/60 mb-4' : 'inline-flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4'}>
            <span>Trusted by industry leaders</span>
          </div>
          <div className={isWild ? 'flex items-center justify-center space-x-8 opacity-70' : 'flex items-center justify-center space-x-8 opacity-60'}>
            {/* Company logos placeholder */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={isWild ? 'w-24 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center' : 'w-24 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center'}>
                <span className={isWild ? 'text-xs font-medium text-gray-200/60' : 'text-xs font-medium text-gray-500 dark:text-gray-400'}>Logo {i}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;