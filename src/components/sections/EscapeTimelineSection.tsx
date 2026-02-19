import React from 'react';

interface EscapeTimelineSectionProps {
  variant?: 'default' | 'wild';
}

const EscapeTimelineSection: React.FC<EscapeTimelineSectionProps> = ({ variant = 'default' }) => {
  const isWild = variant === 'wild';

  return (
    <section className={isWild ? 'py-20 bg-gray-950' : 'py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800'}>
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className={isWild ? 'font-display text-4xl sm:text-5xl font-bold text-white mb-6 tracking-[-0.02em]' : 'text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6'}>
            The Great Corporate Escape
          </h2>
          <p className={isWild ? 'text-xl text-gray-200/80 max-w-3xl mx-auto' : 'text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto'}>
            Every rebel's journey looks different, but the destination is the same: building things that matter.
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline SVG */}
          <div className="w-full overflow-x-auto">
            <svg width="100%" height="600" viewBox="0 0 1000 300" className="min-w-[800px]">
              <defs>
                <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{stopColor:'#7f1d1d', stopOpacity:1}} />
                  <stop offset="70%" style={{stopColor:'#fbbf24', stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:'#059669', stopOpacity:1}} />
                </linearGradient>
                <filter id="shadow">
                  <feDropShadow dx="2" dy="2" stdDeviation="2" floodOpacity="0.3"/>
                </filter>
              </defs>
              
              {/* Timeline line */}
              <line x1="100" y1="150" x2="900" y2="150" stroke="url(#timelineGrad)" strokeWidth="8" strokeLinecap="round"/>
              
              {/* Year markers */}
              <text x="150" y="140" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="#6b7280">2010</text>
              <text x="300" y="140" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="#6b7280">2015</text>
              <text x="500" y="140" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="#6b7280">2020</text>
              <text x="700" y="140" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="#6b7280">2024</text>
              <text x="850" y="140" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="#6b7280">2026</text>
              
              {/* Event 1: Corporate Prison */}
              <circle cx="150" cy="150" r="8" fill="#7f1d1d"/>
              <rect x="100" y="50" width="100" height="80" fill="#7f1d1d" stroke="#991b1b" strokeWidth="2" rx="5" filter="url(#shadow)"/>
              <text x="150" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white">TRAPPED</text>
              <text x="150" y="85" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">First corporate job</text>
              <text x="150" y="98" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">8 meetings/day</text>
              <text x="150" y="111" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">Soul slowly dying</text>
              <text x="150" y="124" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">😭 Despair level: 9/10</text>
              
              {/* Event 2: Peak Suffering */}
              <circle cx="300" cy="150" r="8" fill="#b91c1c"/>
              <rect x="250" y="50" width="100" height="80" fill="#b91c1c" stroke="#dc2626" strokeWidth="2" rx="5" filter="url(#shadow)"/>
              <text x="300" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white">PEAK HELL</text>
              <text x="300" y="85" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">Senior dev role</text>
              <text x="300" y="98" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">More responsibility</text>
              <text x="300" y="111" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">Same BS processes</text>
              <text x="300" y="124" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#fca5a5">💀 Burnout begins</text>
              
              {/* Event 3: Awakening */}
              <circle cx="500" cy="150" r="8" fill="#f59e0b"/>
              <rect x="450" y="50" width="100" height="80" fill="#f59e0b" stroke="#d97706" strokeWidth="2" rx="5" filter="url(#shadow)"/>
              <text x="500" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white">AWAKENING</text>
              <text x="500" y="85" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#451a03">"This is insane"</text>
              <text x="500" y="98" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#451a03">Discovers kayaking</text>
              <text x="500" y="111" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#451a03">Life outside work</text>
              <text x="500" y="124" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#451a03">💡 Hope returns</text>
              
              {/* Event 4: Planning Escape */}
              <circle cx="700" cy="150" r="8" fill="#10b981"/>
              <rect x="650" y="50" width="100" height="80" fill="#10b981" stroke="#059669" strokeWidth="2" rx="5" filter="url(#shadow)"/>
              <text x="700" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white">PLANNING</text>
              <text x="700" y="85" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#064e3b">Building side projects</text>
              <text x="700" y="98" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#064e3b">Kayak community</text>
              <text x="700" y="111" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#064e3b">FastAPI + Svelte</text>
              <text x="700" y="124" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#064e3b">🛶 Freedom brewing</text>
              
              {/* Event 5: Freedom */}
              <circle cx="850" cy="150" r="8" fill="#059669"/>
              <rect x="800" y="50" width="100" height="80" fill="#059669" stroke="#047857" strokeWidth="2" rx="5" filter="url(#shadow)"/>
              <text x="850" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="bold" fill="white">FREEDOM!</text>
              <text x="850" y="85" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#d1fae5">Escaped to Sweden</text>
              <text x="850" y="98" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#d1fae5">Built Idun + Buttler</text>
              <text x="850" y="111" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#d1fae5">No more meetings</text>
              <text x="850" y="124" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fill="#d1fae5">🎉 Happiness: 11/10</text>
              
              {/* Mood indicators */}
              <text x="150" y="200" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="24">😭</text>
              <text x="300" y="200" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="24">💀</text>
              <text x="500" y="200" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="24">💡</text>
              <text x="700" y="200" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="24">🛶</text>
              <text x="850" y="200" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="24">🎉</text>
              
              {/* Bottom stages */}
              <text x="150" y="230" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#7f1d1d">Denial</text>
              <text x="300" y="230" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#b91c1c">Anger</text>
              <text x="500" y="230" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#d97706">Bargaining</text>
              <text x="700" y="230" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#059669">Acceptance</text>
              <text x="850" y="230" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#047857">Rebellion!</text>
            </svg>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className={isWild ? 'text-lg text-gray-200/70 italic' : 'text-lg text-gray-600 dark:text-gray-300 font-style-italic'}>
            "Every rebel's journey looks different, but the destination is the same: building things that matter."
          </p>
        </div>
      </div>
    </section>
  );
};

export default EscapeTimelineSection;