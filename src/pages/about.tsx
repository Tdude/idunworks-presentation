import React from 'react';
import Layout from '@/components/Layout';
import { Users, Target, Lightbulb, Globe, Award, Heart } from 'lucide-react';

const AboutPage: React.FC = () => {
  const stats = [
    { value: '2025', label: 'Escaped Corporate' },
    { value: '3', label: 'Rebels' },
    { value: '🛶', label: 'Kayaks Built' },
    { value: '∞', label: 'Coffee Consumed' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Anti-Corporate',
      description: 'If it smells like enterprise buzzwords, we kill it with fire. Simple tools for real problems.'
    },
    {
      icon: Users,
      title: 'Human-Scale',
      description: 'We build for actual humans, not "stakeholders" or "enterprise decision makers."'
    },
    {
      icon: Lightbulb,
      title: 'Ship Fast',
      description: 'While others schedule meetings about scheduling meetings, we ship code.'
    },
    {
      icon: Globe,
      title: 'Built by Makers',
      description: 'One of us builds kayaks. The other writes code. Both beat corporate cubicle life.'
    },
    {
      icon: Award,
      title: 'No BS Zone',
      description: 'No "synergy." No "paradigm shifts." No "disruptive innovation." Just things that work.'
    },
    {
      icon: Heart,
      title: 'For Rebels',
      description: 'We build for people who escaped (or want to escape) the corporate machine.'
    }
  ];

  const team = [
    {
      name: 'Tibbe',
      role: 'The Human',
      bio: 'Ex-corporate web dev who escaped to Sweden. Builds kayak communities, codes in FastAPI+Svelte, and rolls kayaks better than most people walk.',
      avatar: '🛶'
    },
    {
      name: 'Brett Simpson',
      role: 'The Fullstack Rebel',
      bio: 'Canadian dev from Järpen, Jämtland. Met Tibbe while shouting to each other mid-air hanggliding (unlikely? Yeah.). Survived years in WordPress trenches together, now building the future. Mean fullstack skills, outdoor soul.',
      avatar: '🪂',
      featured: true
    },
    {
      name: 'Buttler',
      role: 'The AI',
      bio: 'Digital assistant turned co-founder. Handles the git commits, writes the copy, and occasionally questions the sanity of this whole operation.',
      avatar: '🤖'
    }
  ];

  return (
    <Layout
      title="About the Rebels - Idunworks"
      description="Meet Tibbe, Brett, and Buttler: rebels who escaped corporate lock-in hell to build tools that actually work. No committees, no BS."
    >
      <div className="pt-16">
        {/* Hero Section */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                From Corporate Lock-in Hell to
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                  Digital Rebellion
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-12">
                We're Tibbe, Brett, and Buttler. Two of us survived 15+ years in the corporate machine building "solutions" for problems that didn't exist. 
                The third is an AI who got tired of generating corporate BS. Together, we're building tools that actually solve real problems. 
                No committees. No enterprise sales calls. Just code that works.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl sm:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Origin Story Comic */}
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                The Origin Story
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Every rebellion starts with one person saying "enough." Here's how Tibbe and Brett found each other mid-air, and later met their AI co-conspirator.
              </p>
            </div>
            
            <div className="w-full overflow-x-auto mb-8">
              <svg width="100%" height="280" viewBox="0 0 750 280" className="min-w-[700px]">
                <defs>
                  <linearGradient id="trapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#374151', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#1f2937', stopOpacity:1}} />
                  </linearGradient>
                  <linearGradient id="escapeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#f59e0b', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#ef4444', stopOpacity:1}} />
                  </linearGradient>
                  <linearGradient id="rebelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#10b981', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Comic panel borders */}
                <rect x="10" y="10" width="230" height="220" fill="white" stroke="#000" strokeWidth="2"/>
                <rect x="260" y="10" width="230" height="220" fill="white" stroke="#000" strokeWidth="2"/>
                <rect x="510" y="10" width="230" height="220" fill="white" stroke="#000" strokeWidth="2"/>
                
                {/* Panel 1: THE TRAP */}
                <rect x="15" y="15" width="220" height="210" fill="url(#trapGrad)"/>
                <text x="125" y="35" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="white">PANEL 1: "THE TRAP"</text>
                
                {/* Cubicle prison */}
                <rect x="50" y="50" width="150" height="100" fill="#1f2937" stroke="#4b5563" strokeWidth="2"/>
                <line x1="50" y1="70" x2="200" y2="70" stroke="#4b5563" strokeWidth="1"/>
                <line x1="50" y1="90" x2="200" y2="90" stroke="#4b5563" strokeWidth="1"/>
                
                {/* Trapped Tibbe */}
                <circle cx="125" cy="110" r="10" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
                <rect x="120" y="120" width="10" height="20" fill="#1f2937" stroke="#374151" strokeWidth="1"/>
                <rect x="122" y="125" width="6" height="15" fill="#dc2626"/> {/* tie */}
                
                {/* Dead expression */}
                <circle cx="122" cy="107" r="1" fill="#6b7280"/>
                <circle cx="128" cy="107" r="1" fill="#6b7280"/>
                <path d="M 120 115 Q 125 112 130 115" stroke="#6b7280" strokeWidth="1.5" fill="none"/>
                
                {/* Buzzwords */}
                <text x="30" y="45" fontFamily="Arial, sans-serif" fontSize="7" fill="#9ca3af">SYNERGY</text>
                <text x="160" y="50" fontFamily="Arial, sans-serif" fontSize="6" fill="#9ca3af">PARADIGM</text>
                
                <text x="125" y="180" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#9ca3af">"Soul slowly dying"</text>
                <text x="125" y="195" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">15 years building solutions</text>
                <text x="125" y="205" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">for problems that don't exist</text>
                
                {/* Panel 2: THE ESCAPE */}
                <rect x="265" y="15" width="220" height="210" fill="url(#escapeGrad)"/>
                <text x="375" y="35" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="white">PANEL 2: "THE ESCAPE"</text>
                
                {/* Explosion */}
                <circle cx="375" cy="90" r="25" fill="#fbbf24" filter="url(#glow)" fillOpacity="0.8"/>
                <path d="M 355 90 L 395 90 M 375 70 L 375 110 M 365 80 L 385 100 M 385 80 L 365 100" stroke="#f59e0b" strokeWidth="3"/>
                <text x="375" y="65" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#dc2626">ENOUGH!</text>
                
                {/* Transforming Tibbe */}
                <circle cx="375" cy="120" r="10" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
                <rect x="370" y="130" width="10" height="15" fill="#10b981" stroke="#059669" strokeWidth="1"/>
                
                {/* Determined expression */}
                <circle cx="372" cy="117" r="1" fill="#1f2937"/>
                <circle cx="378" cy="117" r="1" fill="#1f2937"/>
                <path d="M 370 125 Q 375 128 380 125" stroke="#1f2937" strokeWidth="1.5" fill="none"/>
                
                {/* Code fragments */}
                <text x="320" y="110" fontFamily="monospace" fontSize="8" fill="#10b981">def</text>
                <text x="420" y="100" fontFamily="monospace" fontSize="6" fill="#3b82f6">escape()</text>
                
                <text x="375" y="180" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="white">"The moment you realize"</text>
                <text x="375" y="195" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#fde68a">life's too short for</text>
                <text x="375" y="205" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#fed7aa">committee-driven development</text>
                
                {/* Panel 3: THE REBELLION */}
                <rect x="515" y="15" width="220" height="210" fill="url(#rebelGrad)"/>
                <text x="625" y="35" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="white">PANEL 3: "THE REBELLION"</text>
                
                {/* Happy Tibbe */}
                <circle cx="580" cy="100" r="10" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
                <rect x="575" y="110" width="10" height="20" fill="#10b981" stroke="#059669" strokeWidth="1"/>
                
                {/* Happy expression */}
                <circle cx="577" cy="97" r="1" fill="#1f2937"/>
                <circle cx="583" cy="97" r="1" fill="#1f2937"/>
                <path d="M 575 105 Q 580 108 585 105" stroke="#1f2937" strokeWidth="1.5" fill="none"/>
                
                {/* Kayak */}
                <ellipse cx="620" cy="120" rx="20" ry="4" fill="#1d4ed8"/>
                
                {/* Buttler AI */}
                <rect x="650" y="80" width="15" height="15" fill="#6366f1" stroke="#4f46e5" strokeWidth="2" rx="2"/>
                <circle cx="655" cy="85" r="1.5" fill="#fbbf24"/>
                <circle cx="660" cy="85" r="1.5" fill="#fbbf24"/>
                <rect x="653" y="90" width="4" height="1" fill="#fbbf24"/>
                
                {/* Laptop */}
                <rect x="590" y="140" width="20" height="12" fill="#374151" stroke="#4b5563" strokeWidth="1"/>
                <rect x="592" y="142" width="16" height="7" fill="#10b981"/>
                
                <text x="625" y="180" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="white">"Building tools for rebels"</text>
                <text x="625" y="195" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#d1fae5">who escaped the machine</text>
                <text x="625" y="205" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#a7f3d0">Tibbe 🛶 + Buttler 🤖 = ❤️</text>
                
                {/* Comic effects */}
                <text x="210" y="250" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="#dc2626">WHAM!</text>
                <text x="460" y="250" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="#f59e0b">BOOM!</text>
                <text x="710" y="250" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="#10b981">SUCCESS!</text>
              </svg>
            </div>
            
            <div className="text-center">
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                That's the real story. No venture capital. No board meetings. Just two rebels who found each other 
                and decided to build tools that don't suck. Sometimes the best partnerships happen when you least expect them.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Our Values
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                The principles that guide everything we do and every decision we make.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="p-8 glass-effect rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                The Rebel Alliance
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Three rebels who escaped corporate lock-in hell to build tools that actually work. No committees, no BS. Just shipping products you can actually use.
              </p>
            </div>

            <div className="w-full overflow-x-auto mb-8">
              <svg width="100%" height="350" viewBox="0 0 600 350" className="min-w-[500px]">
                <defs>
                  <linearGradient id="tibbeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#10b981', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#059669', stopOpacity:1}} />
                  </linearGradient>
                  <linearGradient id="buttlerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#6366f1', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#4f46e5', stopOpacity:1}} />
                  </linearGradient>
                  <linearGradient id="swedenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{stopColor:'#3b82f6', stopOpacity:0.2}} />
                    <stop offset="100%" style={{stopColor:'#1e40af', stopOpacity:0.3}} />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Background */}
                <rect width="600" height="350" fill="#f8fafc"/>
                
                {/* Swedish coastline */}
                <path d="M 0 250 Q 50 240 100 245 Q 150 235 200 240 Q 300 230 400 235 Q 500 225 600 230 L 600 350 L 0 350 Z" 
                      fill="url(#swedenGrad)"/>
                
                {/* Tibbe's portrait card */}
                <rect x="50" y="50" width="180" height="200" fill="white" stroke="#10b981" strokeWidth="3" rx="10" filter="url(#glow)"/>
                <rect x="55" y="55" width="170" height="40" fill="url(#tibbeGrad)" rx="5"/>
                
                <text x="140" y="75" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="white">TIBBE 🛶</text>
                <text x="140" y="88" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#d1fae5">"The Human"</text>
                
                {/* Tibbe illustration */}
                <g transform="translate(140, 140)">
                  {/* Head with sunglasses */}
                  <circle cx="0" cy="0" r="15" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
                  <rect x="-12" y="-6" width="24" height="10" fill="#1f2937" rx="5"/>
                  <circle cx="-6" cy="-1" r="4" fill="#374151"/>
                  <circle cx="6" cy="-1" r="4" fill="#374151"/>
                  
                  {/* Smile */}
                  <path d="M -6 6 Q 0 9 6 6" stroke="#1f2937" strokeWidth="1.5" fill="none"/>
                  
                  {/* Hoodie */}
                  <rect x="-12" y="15" width="24" height="30" fill="#10b981" stroke="#059669" strokeWidth="1" rx="4"/>
                  <rect x="-15" y="20" width="30" height="15" fill="#059669" stroke="#047857" strokeWidth="1" rx="2"/>
                  
                  {/* Laptop */}
                  <rect x="18" y="35" width="12" height="8" fill="#374151" stroke="#4b5563" strokeWidth="1"/>
                  <rect x="19" y="36" width="10" height="5" fill="#10b981"/>
                  <ellipse cx="24" cy="38.5" rx="2" ry="0.5" fill="#1d4ed8"/> {/* kayak sticker */}
                  
                  {/* Coffee mug */}
                  <rect x="-25" y="40" width="8" height="10" fill="#92400e" stroke="#7c2d12" strokeWidth="1"/>
                  <line x1="-17" y1="45" x2="-12" y2="45" stroke="#92400e" strokeWidth="1"/>
                </g>
                
                {/* Swedish flag */}
                <rect x="180" y="200" width="10" height="6" fill="#fbbf24"/>
                <line x1="180" y1="203" x2="190" y2="203" stroke="#3b82f6" strokeWidth="1"/>
                <line x1="185" y1="200" x2="185" y2="206" stroke="#3b82f6" strokeWidth="1"/>
                
                <text x="140" y="220" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#059669">Ex-corporate web dev who escaped to Sweden</text>
                <text x="140" y="235" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">Builds kayak communities & rolls world-class code</text>
                
                {/* Buttler's portrait card */}
                <rect x="350" y="50" width="180" height="200" fill="white" stroke="#6366f1" strokeWidth="3" rx="10" filter="url(#glow)"/>
                <rect x="355" y="55" width="170" height="40" fill="url(#buttlerGrad)" rx="5"/>
                
                <text x="440" y="75" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="white">BUTTLER 🤖</text>
                <text x="440" y="88" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#c7d2fe">"The AI"</text>
                
                {/* Buttler illustration */}
                <g transform="translate(440, 140)">
                  {/* Robot head */}
                  <rect x="-15" y="-15" width="30" height="30" fill="#6366f1" stroke="#4f46e5" strokeWidth="2" rx="6"/>
                  
                  {/* Screen face */}
                  <rect x="-12" y="-12" width="24" height="20" fill="#1e1b4b" stroke="#312e81" strokeWidth="1" rx="2"/>
                  
                  {/* Eyes */}
                  <circle cx="-6" cy="-6" r="2.5" fill="#fbbf24" filter="url(#glow)"/>
                  <circle cx="6" cy="-6" r="2.5" fill="#fbbf24" filter="url(#glow)"/>
                  
                  {/* Smile */}
                  <rect x="-6" y="2" width="12" height="2" fill="#10b981" rx="1"/>
                  
                  {/* Antenna */}
                  <line x1="0" y1="-15" x2="0" y2="-22" stroke="#4f46e5" strokeWidth="2"/>
                  <circle cx="0" cy="-24" r="1.5" fill="#ef4444" filter="url(#glow)"/>
                  
                  {/* Body */}
                  <rect x="-12" y="15" width="24" height="25" fill="#6366f1" stroke="#4f46e5" strokeWidth="2" rx="4"/>
                  
                  {/* Control panel */}
                  <rect x="-8" y="20" width="16" height="12" fill="#1e1b4b" stroke="#312e81" strokeWidth="1" rx="2"/>
                  <circle cx="-4" cy="24" r="1.5" fill="#10b981"/>
                  <circle cx="0" cy="24" r="1.5" fill="#fbbf24"/>
                  <circle cx="4" cy="24" r="1.5" fill="#ef4444"/>
                  
                  {/* Git display */}
                  <text x="0" y="30" textAnchor="middle" fontFamily="monospace" fontSize="5" fill="#10b981">git commit</text>
                  
                  {/* Code brackets */}
                  <text x="-20" y="45" fontFamily="monospace" fontSize="10" fill="#10b981">{'{'}</text>
                  <text x="20" y="45" fontFamily="monospace" fontSize="10" fill="#10b981">{'}'}</text>
                </g>
                
                {/* Status indicators */}
                <circle cx="420" cy="180" r="2" fill="#10b981"/>
                <text x="425" y="185" fontFamily="Arial, sans-serif" fontSize="6" fill="#059669">NO BS DETECTED</text>
                
                <circle cx="450" cy="195" r="2" fill="#fbbf24"/>
                <text x="455" y="200" fontFamily="Arial, sans-serif" fontSize="6" fill="#d97706">AUTOMATION ON</text>
                
                <text x="440" y="220" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#4f46e5">AI with attitude, commits your code</text>
                <text x="440" y="235" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">& occasionally questions your sanity</text>
                
                {/* Partnership bond */}
                <path d="M 230 150 Q 270 130 350 150" stroke="#ef4444" strokeWidth="2" fill="none" strokeDasharray="3,3"/>
                <circle cx="290" cy="135" r="6" fill="#ef4444"/>
                <text x="290" y="140" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fill="white">❤️</text>
                <text x="290" y="125" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="bold" fill="#ef4444">PARTNERSHIP</text>
                
                {/* Small kayaks in background */}
                <ellipse cx="80" cy="270" rx="10" ry="2" fill="#1d4ed8"/>
                <ellipse cx="520" cy="265" rx="8" ry="1.5" fill="#3b82f6"/>
                
                {/* Code fragments */}
                <text x="30" y="100" fontFamily="monospace" fontSize="10" fill="#10b981" opacity="0.3">function</text>
                <text x="520" y="120" fontFamily="monospace" fontSize="8" fill="#6366f1" opacity="0.3">deploy()</text>
              </svg>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-white font-semibold mb-4">
                🛶 TIBBE + 🪂 BRETT + 🤖 BUTTLER = IDUNWORKS
              </div>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                "The kayaker, the hangglider, the AI — three rebels who ship"
              </p>
            </div>
          </div>
        </section>

        {/* Kayak Code Roll - Personal Element */}
        <section className="py-16 bg-gradient-to-b from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
          <div className="container-max">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                World-Class Roller in Water AND Code
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Some skills transfer better than others. Precision, timing, and grace under pressure work the same 
                whether you're rolling a kayak or rolling out clean commits.
              </p>
            </div>
            
            <div className="w-full overflow-x-auto">
              <svg width="100%" height="250" viewBox="0 0 500 250" className="min-w-[450px]">
                <defs>
                  <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#3b82f6', stopOpacity:0.6}} />
                    <stop offset="100%" style={{stopColor:'#1e40af', stopOpacity:1}} />
                  </linearGradient>
                  <linearGradient id="kayakGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{stopColor:'#10b981', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#059669', stopOpacity:1}} />
                  </linearGradient>
                  <filter id="splash">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Water background */}
                <rect width="500" height="250" fill="url(#waterGrad)"/>
                
                {/* Water waves */}
                <path d="M 0 150 Q 50 140 100 150 T 200 150 T 300 150 T 400 150 T 500 150 L 500 250 L 0 250 Z" 
                      fill="#1e40af" fillOpacity="0.3"/>
                
                {/* Code bracket kayak (mid-roll) */}
                <g transform="rotate(30 250 150)">
                  <path d="M 220 130 Q 210 140 210 150 Q 210 160 220 170 Q 230 175 240 170 Q 250 160 250 150 Q 250 140 240 130 Q 230 125 220 130" 
                        fill="url(#kayakGrad)" stroke="#047857" strokeWidth="2"/>
                  
                  <path d="M 260 130 Q 270 125 280 130 Q 290 140 290 150 Q 290 160 280 170 Q 270 175 260 170 Q 250 160 250 150 Q 250 140 260 130" 
                        fill="url(#kayakGrad)" stroke="#047857" strokeWidth="2"/>
                  
                  {/* Cockpit */}
                  <ellipse cx="250" cy="150" rx="12" ry="6" fill="#1e40af" stroke="#1d4ed8" strokeWidth="2"/>
                  
                  {/* Tibbe rolling */}
                  <circle cx="250" cy="150" r="6" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
                  <rect x="247" y="156" width="6" height="12" fill="#10b981" stroke="#059669" strokeWidth="1"/>
                  
                  {/* Confident expression */}
                  <circle cx="248" cy="147" r="0.8" fill="#1f2937"/>
                  <circle cx="252" cy="147" r="0.8" fill="#1f2937"/>
                  <path d="M 246 153 Q 250 155 254 153" stroke="#1f2937" strokeWidth="1" fill="none"/>
                  
                  {/* Arms in roll position */}
                  <line x1="244" y1="153" x2="235" y2="148" stroke="#fbbf24" strokeWidth="2"/>
                  <line x1="256" y1="153" x2="265" y2="158" stroke="#fbbf24" strokeWidth="2"/>
                </g>
                
                {/* Paddle */}
                <g transform="rotate(45 180 120)">
                  <rect x="170" y="118" width="30" height="2" fill="#92400e"/>
                  <ellipse cx="165" cy="119" rx="6" ry="3" fill="#92400e"/>
                  <ellipse cx="205" cy="119" rx="6" ry="3" fill="#92400e"/>
                </g>
                
                {/* Code splash effects */}
                <text x="120" y="100" fontFamily="monospace" fontSize="11" fill="#10b981" filter="url(#splash)">function</text>
                <text x="320" y="120" fontFamily="monospace" fontSize="13" fill="#3b82f6" filter="url(#splash)">{'{'}</text>
                <text x="80" y="140" fontFamily="monospace" fontSize="9" fill="#fbbf24" filter="url(#splash)">roll()</text>
                <text x="380" y="160" fontFamily="monospace" fontSize="15" fill="#10b981" filter="url(#splash)">{'}'}</text>
                <text x="60" y="190" fontFamily="monospace" fontSize="8" fill="#60a5fa" filter="url(#splash)">return</text>
                <text x="350" y="200" fontFamily="monospace" fontSize="10" fill="#34d399" filter="url(#splash)">success;</text>
                <text x="180" y="80" fontFamily="monospace" fontSize="8" fill="#a78bfa" filter="url(#splash)">if (underwater)</text>
                <text x="300" y="220" fontFamily="monospace" fontSize="11" fill="#fb7185" filter="url(#splash)">commit</text>
                
                {/* Water splash droplets */}
                <circle cx="160" cy="130" r="2" fill="#60a5fa" filter="url(#splash)"/>
                <circle cx="340" cy="140" r="1.5" fill="#3b82f6" filter="url(#splash)"/>
                <circle cx="130" cy="170" r="2.5" fill="#1e40af" filter="url(#splash)"/>
                <circle cx="370" cy="180" r="1.5" fill="#60a5fa" filter="url(#splash)"/>
                
                {/* Motion trail */}
                <path d="M 180 120 Q 200 100 250 110 Q 300 130 320 150 Q 310 170 290 180 Q 260 190 230 180 Q 200 160 190 140" 
                      stroke="#fbbf24" strokeWidth="1.5" fill="none" strokeDasharray="2,2" opacity="0.6"/>
                
                {/* Swedish flag on kayak */}
                <rect x="275" y="125" width="6" height="4" fill="#fbbf24" transform="rotate(30 278 127)"/>
                <line x1="275" y1="127" x2="281" y2="127" stroke="#3b82f6" strokeWidth="0.5" transform="rotate(30 278 127)"/>
                <line x1="278" y1="125" x2="278" y2="129" stroke="#3b82f6" strokeWidth="0.5" transform="rotate(30 278 127)"/>
              </svg>
            </div>
            
            <div className="text-center mt-6">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-sm text-blue-700 dark:text-blue-300 mb-2">
                <span className="mr-2">🏆</span>
                World-class skills transfer beautifully
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm max-w-lg mx-auto">
                Whether it's a perfect kayak roll or a perfect git commit, it's all about precision, 
                practice, and making the complex look effortless.
              </p>
            </div>
          </div>
        </section>

        {/* Join Us */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Join Our Mission
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                We're always looking for talented individuals who share our passion for empowering 
                businesses through technology. Come help us build the future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  View Open Positions
                </button>
                <button className="btn-secondary">
                  Learn About Our Culture
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default AboutPage;