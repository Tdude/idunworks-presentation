import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Clock, Users, Zap } from 'lucide-react';

interface CTASectionProps {
  variant?: 'default' | 'wild';
}

const CTASection: React.FC<CTASectionProps> = ({ variant = 'default' }) => {
  const isWild = variant === 'wild';

  const benefits = [
    {
      icon: Clock,
      text: '14-day free trial'
    },
    {
      icon: Users,
      text: 'No setup fees'
    },
    {
      icon: Zap,
      text: 'Instant activation'
    },
    {
      icon: CheckCircle,
      text: 'Cancel anytime'
    }
  ];

  return (
    <section className={isWild ? 'section-padding bg-gray-950 relative overflow-hidden' : 'section-padding gradient-bg relative overflow-hidden'}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className={isWild ? 'absolute -top-56 -left-56 w-[520px] h-[520px] bg-primary-500/18 rounded-full blur-3xl' : 'absolute -top-32 -left-32 w-64 h-64 bg-primary-300/20 rounded-full blur-3xl animate-pulse-slow'}></div>
        <div className={isWild ? 'absolute -bottom-56 -right-56 w-[520px] h-[520px] bg-accent-500/14 rounded-full blur-3xl' : 'absolute -bottom-32 -right-32 w-80 h-80 bg-accent-300/20 rounded-full blur-3xl animate-pulse-slow'} style={isWild ? undefined : {animationDelay: '1s'}}></div>
        {isWild && (
          <>
            <div className="absolute inset-0 opacity-[0.10]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:72px_72px]" />
            </div>
            <div className="absolute left-1/2 top-24 h-24 w-[1200px] -translate-x-1/2 -skew-y-6 bg-gradient-to-r from-transparent via-primary-500/25 to-transparent" />
            <div className="absolute left-1/2 bottom-28 h-32 w-[1200px] -translate-x-1/2 skew-y-6 bg-gradient-to-r from-transparent via-accent-500/20 to-transparent" />
          </>
        )}
      </div>

      <div className="container-max relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className={isWild ? 'inline-flex items-center px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10' : 'inline-flex items-center px-4 py-2 rounded-full bg-white/20 dark:bg-gray-800/30 backdrop-blur-sm border border-white/30 dark:border-gray-700/50'}>
              <Zap className="w-4 h-4 text-accent-600 mr-2" />
              <span className={isWild ? 'text-sm font-medium text-gray-200' : 'text-sm font-medium text-gray-800 dark:text-gray-200'}>
                Ready to transform your business?
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h2 className={isWild ? 'font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-[-0.02em]' : 'text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight'}>
                Start Your Journey
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                  Today
                </span>
              </h2>
              <p className={isWild ? 'text-xl text-gray-200/80 max-w-2xl mx-auto leading-relaxed' : 'text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed'}>
                Join thousands of businesses already transforming their operations. 
                Get started with our full-featured platform in minutes.
              </p>
            </div>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-6 my-12">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div 
                    key={index}
                    className={isWild ? 'flex items-center space-x-2 px-4 py-2 rounded-lg backdrop-blur-sm bg-white/5 border border-white/10' : 'flex items-center space-x-2 px-4 py-2 glass-effect rounded-lg'}
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <Icon className="w-4 h-4 text-green-500" />
                    <span className={isWild ? 'text-sm font-medium text-gray-200/80' : 'text-sm font-medium text-gray-700 dark:text-gray-300'}>
                      {benefit.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="btn-primary group text-lg px-8 py-4">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link href="/demo" className="btn-secondary text-lg px-8 py-4">
                Schedule Demo
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className={isWild ? 'pt-12 border-t border-white/10' : 'pt-12 border-t border-white/20 dark:border-gray-700/50'}>
              <p className={isWild ? 'text-sm text-gray-200/60 mb-6' : 'text-sm text-gray-600 dark:text-gray-400 mb-6'}>
                Trusted by over 10,000 businesses worldwide
              </p>
              
              {/* Security Badges */}
              <div className="flex items-center justify-center space-x-8 opacity-70">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-12 bg-gray-200/50 dark:bg-gray-700/50 rounded-lg flex items-center justify-center mb-2">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">SOC2</span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">Compliant</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-16 h-12 bg-gray-200/50 dark:bg-gray-700/50 rounded-lg flex items-center justify-center mb-2">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">GDPR</span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">Ready</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-16 h-12 bg-gray-200/50 dark:bg-gray-700/50 rounded-lg flex items-center justify-center mb-2">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">ISO</span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">Certified</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-16 h-12 bg-gray-200/50 dark:bg-gray-700/50 rounded-lg flex items-center justify-center mb-2">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">99.9%</span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">Uptime</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="pt-8">
              <p className={isWild ? 'text-sm text-gray-200/60' : 'text-sm text-gray-600 dark:text-gray-400'}>
                Need help getting started? 
                <Link href="/contact" className="text-primary-600 dark:text-primary-400 hover:underline font-medium ml-1">
                  Contact our team
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;