import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play, CheckCircle, Star } from 'lucide-react';

interface HeroSectionProps {
  variant?: 'default' | 'wild';
}

const HeroSection: React.FC<HeroSectionProps> = ({ variant = 'default' }) => {
  const features = [
    'No meetings required',
    'Ships fast, breaks less',
    'Actually solves problems',
    'Built by rebels'
  ];

  const isWild = variant === 'wild';

  return (
    <section className={isWild ? 'relative min-h-screen flex items-center bg-gray-950' : 'relative min-h-screen flex items-center gradient-bg'}>
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={
            isWild
              ? 'absolute -top-56 -right-56 w-[520px] h-[520px] bg-primary-500/20 rounded-full blur-3xl'
              : 'absolute -top-40 -right-32 w-80 h-80 bg-primary-200/30 rounded-full blur-3xl animate-pulse-slow'
          }
        ></div>
        <div
          className={
            isWild
              ? 'absolute -bottom-56 -left-56 w-[520px] h-[520px] bg-accent-500/15 rounded-full blur-3xl'
              : 'absolute -bottom-32 -left-32 w-64 h-64 bg-accent-200/30 rounded-full blur-3xl animate-pulse-slow'
          }
          style={isWild ? undefined : { animationDelay: '1s' }}
        ></div>

        {isWild && (
          <>
            <div className="absolute inset-0 opacity-[0.22] mix-blend-soft-light">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />
            </div>
            <div className="absolute left-1/2 top-24 h-24 w-[1200px] -translate-x-1/2 -skew-y-6 bg-gradient-to-r from-transparent via-primary-500/25 to-transparent blur-3xl" />
            <div className="absolute left-1/2 bottom-28 h-32 w-[1200px] -translate-x-1/2 skew-y-6 bg-gradient-to-r from-transparent via-accent-500/20 to-transparent blur-3xl" />
            <div className="absolute top-20 left-10 h-24 w-24 rotate-12 rounded-3xl border border-primary-500/30 bg-primary-500/10 blur-3xl" />
            <div className="absolute bottom-24 right-12 h-28 w-28 -rotate-6 rounded-full border border-accent-500/25 bg-accent-500/10 blur-3xl" />
          </>
        )}
      </div>

      <div className="container-max relative">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8 animate-slide-up">
              {/* Badge */}
              <div className={isWild ? 'inline-flex items-center px-4 py-2 rounded-full bg-gray-900/60 border border-red-500/30' : 'inline-flex items-center px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-700/50'}>
                <Star className="w-4 h-4 text-red-600 dark:text-red-400 mr-2" />
                <span className={isWild ? 'text-sm font-medium text-red-200' : 'text-sm font-medium text-red-700 dark:text-red-300'}>
                  Want to escape corporate lock-in hell? You're in the right place.
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-4">
                <h1 className={isWild ? 'font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-[-0.03em]' : 'text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight'}>
                  Remember Building
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                    Things That Mattered?
                  </span>
                </h1>
                <p className={isWild ? 'text-xl text-gray-200/80 max-w-2xl leading-relaxed' : 'text-xl text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed'}>
                  Yeah, us too. Tibbe and Brett spent years in corporate dungeons building "solutions" nobody wanted. 
                  Then we broke out and started building tools for rebels like us. No BS. No committees. Just code that works.
                </p>
              </div>

              {/* Feature List */}
              <div className="grid grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div key={feature} className="flex items-center space-x-2" style={{animationDelay: `${index * 0.1}s`}}>
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className={isWild ? 'text-gray-200/80 text-sm font-medium' : 'text-gray-700 dark:text-gray-300 text-sm font-medium'}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary group">
                  Let's Build Something
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link href="/about" className="btn-secondary group">
                  <Play className="mr-2 w-4 h-4" />
                  Our Story
                </Link>
              </div>

              {/* Social Proof */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="text-center">
                  <div className={isWild ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-gray-900 dark:text-white'}>20+</div>
                  <div className={isWild ? 'text-sm text-gray-200/70' : 'text-sm text-gray-600 dark:text-gray-400'}>Years Coding</div>
                </div>
                <div className="text-center">
                  <div className={isWild ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-gray-900 dark:text-white'}>0</div>
                  <div className={isWild ? 'text-sm text-gray-200/70' : 'text-sm text-gray-600 dark:text-gray-400'}>VC Money</div>
                </div>
                <div className="text-center">
                  <div className={isWild ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-gray-900 dark:text-white'}>∞</div>
                  <div className={isWild ? 'text-sm text-gray-200/70' : 'text-sm text-gray-600 dark:text-gray-400'}>Passion Projects</div>
                </div>
              </div>
            </div>

            {/* Visual/Demo */}
            <div className="relative lg:pl-8">
              <div className="relative">
                {/* Corporate Prison Break Illustration */}
                <div className="relative glass-effect rounded-2xl p-4 shadow-2xl animate-float overflow-hidden">
                  <svg width="100%" height="300" viewBox="0 0 600 400" className="w-full h-auto">
                    {/* Background split */}
                    <rect x="0" y="0" width="300" height="400" fill="url(#prisonGrad)"/>
                    <rect x="300" y="0" width="300" height="400" fill="url(#freedomGrad)"/>
                    
                    {/* Gradients */}
                    <defs>
                      <linearGradient id="prisonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{stopColor:'#374151', stopOpacity:1}} />
                        <stop offset="100%" style={{stopColor:'#1f2937', stopOpacity:1}} />
                      </linearGradient>
                      <linearGradient id="freedomGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
                        <stop offset="100%" style={{stopColor:'#10b981', stopOpacity:1}} />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Prison building */}
                    <rect x="50" y="100" width="200" height="200" fill="#1f2937" stroke="#4b5563" strokeWidth="2"/>
                    
                    {/* Prison windows with bars */}
                    <rect x="70" y="120" width="40" height="30" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
                    <line x1="75" y1="120" x2="75" y2="150" stroke="#6b7280" strokeWidth="2"/>
                    <line x1="85" y1="120" x2="85" y2="150" stroke="#6b7280" strokeWidth="2"/>
                    <line x1="95" y1="120" x2="95" y2="150" stroke="#6b7280" strokeWidth="2"/>
                    <line x1="105" y1="120" x2="105" y2="150" stroke="#6b7280" strokeWidth="2"/>
                    
                    {/* Trapped figure in suit */}
                    <circle cx="150" cy="200" r="15" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
                    <rect x="140" y="215" width="20" height="40" fill="#1f2937" stroke="#374151" strokeWidth="1"/>
                    <rect x="148" y="220" width="4" height="20" fill="#dc2626"/> {/* tie */}
                    
                    {/* Corporate buzzwords */}
                    <text x="80" y="80" fontFamily="Arial, sans-serif" fontSize="8" fill="#6b7280">SYNERGY</text>
                    <text x="180" y="90" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">PARADIGM</text>
                    
                    {/* Explosion effect */}
                    <circle cx="300" cy="200" r="30" fill="#fbbf24" filter="url(#glow)" fillOpacity="0.7"/>
                    <path d="M 280 200 L 320 200 M 300 180 L 300 220 M 290 190 L 310 210 M 310 190 L 290 210" stroke="#f59e0b" strokeWidth="4"/>
                    <text x="300" y="170" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#f59e0b">ESCAPE!</text>
                    
                    {/* Freedom side - Sun */}
                    <circle cx="500" cy="80" r="20" fill="#fbbf24" filter="url(#glow)"/>
                    
                    {/* Tibbe kayaking */}
                    <ellipse cx="450" cy="250" rx="35" ry="6" fill="#1d4ed8"/>
                    <circle cx="450" cy="240" r="10" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
                    <rect x="444" y="250" width="12" height="20" fill="#10b981" stroke="#059669" strokeWidth="1"/>
                    
                    {/* Happy expression */}
                    <circle cx="447" cy="237" r="1" fill="#1f2937"/>
                    <circle cx="453" cy="237" r="1" fill="#1f2937"/>
                    <path d="M 444 245 Q 450 248 456 245" stroke="#1f2937" strokeWidth="1.5" fill="none"/>
                    
                    {/* Kayak paddle */}
                    <line x1="430" y1="245" x2="420" y2="235" stroke="#92400e" strokeWidth="2"/>
                    <ellipse cx="415" cy="232" rx="6" ry="2" fill="#92400e"/>
                    
                    {/* Buttler AI */}
                    <rect x="520" y="220" width="25" height="25" fill="#6366f1" stroke="#4f46e5" strokeWidth="2" rx="3"/>
                    <circle cx="527" cy="227" r="2" fill="#fbbf24"/>
                    <circle cx="538" cy="227" r="2" fill="#fbbf24"/>
                    <rect x="525" y="235" width="8" height="2" fill="#fbbf24"/>
                    
                    {/* Code brackets */}
                    <text x="480" y="180" fontFamily="monospace" fontSize="12" fill="#10b981">{'{'}</text>
                    <text x="520" y="170" fontFamily="monospace" fontSize="10" fill="#10b981">{'}'}</text>
                    
                    {/* Laptop */}
                    <rect x="490" y="280" width="30" height="18" fill="#374151" stroke="#4b5563" strokeWidth="1"/>
                    <rect x="492" y="282" width="26" height="12" fill="#10b981"/>
                    
                    {/* Labels */}
                    <text x="150" y="330" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#9ca3af">CORPORATE PRISON</text>
                    <text x="450" y="330" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#d1fae5">REBEL PARADISE</text>
                  </svg>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg animate-pulse">
                  🛶
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-medium shadow-lg">
                  Escaped!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;