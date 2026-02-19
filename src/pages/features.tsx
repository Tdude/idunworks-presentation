import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { 
  Workflow, 
  BarChart3, 
  Brain, 
  Shield, 
  Zap, 
  Users,
  Clock,
  Globe,
  CheckCircle,
  ArrowRight,
  Play
} from 'lucide-react';

interface Feature {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  benefits: string[];
  features: string[];
  useCases: string[];
}

const FeaturesPage: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState('automation');

  const features: Record<string, Feature> = {
    automation: {
      id: 'automation',
      icon: Workflow,
      title: 'Git Commits That Actually Work',
      description: 'Remember when git was fun? Before corporate committees turned it into bureaucracy? We built the thing that makes commits automatic so you can get back to coding.',
      benefits: [
        'Never write "fix stuff" commits again',
        'Your git history actually tells a story',
        'Deploy by dragging cards around',
        'No more "please rebase your 47 commits"'
      ],
      features: [
        'Drag-and-drop project boards (Grblpoo!)',
        'Commits written in task briefs ahead of time',
        'Deploy lane triggers automatic git magic',
        'Smart file grouping (no more massive commits)',
        'Actually readable commit history',
        'Zero git ceremony for you'
      ],
      useCases: [
        'Ship features without git anxiety',
        'Organize messy projects into working code',
        'Deploy kayak sites (or whatever you build)',
        'Turn task briefs into clean commit history',
        'Actually finish projects instead of starting over'
      ]
    },
    analytics: {
      id: 'analytics',
      icon: BarChart3,
      title: 'Metrics That Actually Matter',
      description: 'Corporate loves charts that nobody reads. We track stuff you actually care about: How much coffee? How many deploys? Is the site up? Done.',
      benefits: [
        'See what matters, ignore what doesn\'t',
        'Coffee consumption properly tracked',
        'Know if your stuff is broken (immediately)',
        'Deploy frequency = happiness metric'
      ],
      features: [
        'Dashboard: Is it working? Yes/No',
        'Real metrics: uptime, deploys, coffee',
        'Alerts that matter (site down, coffee empty)',
        'Charts that make sense to humans',
        'No KPIs, ROIs, or other BS acronyms',
        'Mobile: still just "is it working?"'
      ],
      useCases: [
        'Track if your kayak site is up',
        'Monitor actual user happiness',
        'Deploy frequency (higher = better)',
        'Coffee vs productivity correlation',
        'Bug-to-fix ratio (should approach 1:1)'
      ]
    },
    ai: {
      id: 'ai',
      icon: Brain,
      title: 'AI That Doesn\'t Suck',
      description: 'Meet Buttler. An AI that writes git commits, fixes your code, and occasionally questions your life choices. No buzzwords, no hype, just helpful.',
      benefits: [
        'Actually helpful AI (revolutionary concept)',
        'Writes better commit messages than you',
        'Fixes bugs while you sleep',
        'Never says "let\'s leverage synergies"'
      ],
      features: [
        'Speaks human, not corporate',
        'Understands context (finally!)',
        'Commits your changes automatically',
        'Suggests improvements, not paradigm shifts',
        'Generates content that doesn\'t suck',
        'Detects BS and kills it with fire'
      ],
      useCases: [
        'Git automation agent (Buttler specialty)',
        'Content creation for rebels',
        'Code review without the ego',
        'Project management for humans',
        'Translate corporate speak to English'
      ]
    },
    security: {
      id: 'security',
      icon: Shield,
      title: 'Security Without the Theatre',
      description: 'We use HTTPS, hash your passwords, and don\'t store credit cards on sticky notes. Revolutionary, we know.',
      benefits: [
        'Your stuff stays your stuff',
        'No password requirements from 2003',
        'Security that actually works vs looks impressive',
        'Compliance without soul-crushing bureaucracy'
      ],
      features: [
        'Encryption (the kind that works)',
        '2FA that doesn\'t hate you',
        'Permissions that make sense',
        'Logs you can actually read',
        'Compliance reports in English',
        'Monitoring that doesn\'t cry wolf'
      ],
      useCases: [
        'Keep your kayak customer data safe',
        'GDPR without hiring lawyers',
        'Password policies that humans can follow',
        'Audit trails that auditors understand',
        'Security that doesn\'t slow you down'
      ]
    }
  };

  const featureCategories = [
    { id: 'automation', label: 'Git Magic', icon: Workflow },
    { id: 'analytics', label: 'Real Metrics', icon: BarChart3 },
    { id: 'ai', label: 'Helpful AI', icon: Brain },
    { id: 'security', label: 'Actual Security', icon: Shield },
  ];

  const currentFeature = features[activeFeature];
  const FeatureIcon = currentFeature.icon;

  return (
    <Layout
      title="Tools That Don't Suck - Idunworks"
      description="Git magic, real metrics, AI that helps instead of hypes, and security without theater. Built by rebels for rebels who want to ship code."
    >
      <div className="pt-16">
        {/* Hero Section */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Powerful Features for
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                  Modern Businesses
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-12">
                Discover the comprehensive suite of tools designed to transform how your business operates. 
                From intelligent automation to advanced analytics, we've got everything you need.
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 glass-effect rounded-2xl p-6 max-w-3xl mx-auto">
                <div className="text-center">
                  <Zap className="w-8 h-8 text-primary-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">10x</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Faster</div>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 text-accent-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">500+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Integrations</div>
                </div>
                <div className="text-center">
                  <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">99.9%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
                </div>
                <div className="text-center">
                  <Globe className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">50+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Countries</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Categories */}
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            {/* Category Navigation */}
            <div className="flex justify-center mb-12">
              <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-2xl">
                {featureCategories.map((category) => {
                  const CategoryIcon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveFeature(category.id)}
                      className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                        activeFeature === category.id
                          ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-lg'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                      }`}
                    >
                      <CategoryIcon className="w-4 h-4" />
                      <span>{category.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Feature Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="space-y-8">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl">
                    <FeatureIcon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                      {currentFeature.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">
                      {currentFeature.description}
                    </p>
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Key Benefits
                  </h3>
                  <div className="space-y-3">
                    {currentFeature.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex space-x-4">
                  <button className="btn-primary group">
                    Try {currentFeature.title}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="btn-secondary group">
                    <Play className="mr-2 w-4 h-4" />
                    Watch Demo
                  </button>
                </div>
              </div>

              {/* Visual Demonstrations */}
              <div className="space-y-6">
                {/* Git Magic Workflow for automation */}
                {activeFeature === 'automation' && (
                  <div className="glass-effect rounded-2xl p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      How Git Magic Works
                    </h3>
                    <div className="w-full overflow-x-auto">
                      <svg width="100%" height="300" viewBox="0 0 900 300" className="min-w-[700px]">
                        <defs>
                          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{stopColor:'#10B981', stopOpacity:1}} />
                            <stop offset="100%" style={{stopColor:'#3B82F6', stopOpacity:1}} />
                          </linearGradient>
                          <filter id="glow">
                            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                            <feMerge>
                              <feMergeNode in="coloredBlur"/>
                              <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                          </filter>
                        </defs>
                        
                        {/* Step 1: Planning */}
                        <rect x="50" y="80" width="100" height="60" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" rx="8"/>
                        <text x="100" y="100" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#f1f5f9">📝 PLAN</text>
                        <text x="100" y="115" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#cbd5e1">Write commits in</text>
                        <text x="100" y="125" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#10b981">task brief</text>
                        
                        {/* Arrow 1 */}
                        <polygon points="155,110 175,105 175,115" fill="#3b82f6" filter="url(#glow)"/>
                        <line x1="155" y1="110" x2="175" y2="110" stroke="#3b82f6" strokeWidth="2"/>
                        
                        {/* Step 2: Coding */}
                        <rect x="180" y="80" width="100" height="60" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" rx="8"/>
                        <text x="230" y="100" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#f1f5f9">💻 CODE</text>
                        <text x="230" y="115" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#cbd5e1">Zero git stress</text>
                        <text x="230" y="125" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#10b981">Just focus</text>
                        
                        {/* Arrow 2 */}
                        <polygon points="285,110 305,105 305,115" fill="#f59e0b" filter="url(#glow)"/>
                        <line x1="285" y1="110" x2="305" y2="110" stroke="#f59e0b" strokeWidth="2"/>
                        
                        {/* Step 3: Drag */}
                        <rect x="310" y="80" width="100" height="60" fill="#1e293b" stroke="#ef4444" strokeWidth="2" rx="8"/>
                        <text x="360" y="100" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#f1f5f9">🎯 DRAG</text>
                        <text x="360" y="115" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#cbd5e1">To deploy lane</text>
                        <text x="360" y="125" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#ef4444">One click!</text>
                        
                        {/* Arrow 3 - Magic */}
                        <polygon points="415,110 435,105 435,115" fill="#ef4444" filter="url(#glow)"/>
                        <line x1="415" y1="110" x2="435" y2="110" stroke="#ef4444" strokeWidth="2"/>
                        <text x="425" y="95" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#fbbf24">✨MAGIC✨</text>
                        
                        {/* Step 4: Buttler */}
                        <rect x="440" y="60" width="120" height="100" fill="#7c2d12" stroke="#fbbf24" strokeWidth="2" rx="8"/>
                        <text x="500" y="80" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#fbbf24">🤖 BUTTLER</text>
                        <text x="500" y="95" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#fed7aa">Reads task brief</text>
                        <text x="500" y="105" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#fed7aa">Analyzes changes</text>
                        <text x="500" y="115" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#fed7aa">Creates commits</text>
                        <text x="500" y="125" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#fed7aa">Pushes to prod</text>
                        <text x="500" y="145" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#10b981">Zero ceremony!</text>
                        
                        {/* Arrow 4 */}
                        <polygon points="565,110 585,105 585,115" fill="#10b981" filter="url(#glow)"/>
                        <line x1="565" y1="110" x2="585" y2="110" stroke="#10b981" strokeWidth="2"/>
                        
                        {/* Step 5: Result */}
                        <rect x="590" y="80" width="100" height="60" fill="#1e293b" stroke="#10b981" strokeWidth="2" rx="8"/>
                        <text x="640" y="100" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#f1f5f9">🎉 DONE</text>
                        <text x="640" y="115" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#cbd5e1">Clean history</text>
                        <text x="640" y="125" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#10b981">Deployed!</text>
                        
                        {/* Before/After */}
                        <rect x="100" y="180" width="250" height="80" fill="#450a0a" stroke="#dc2626" strokeWidth="1" rx="5"/>
                        <text x="225" y="200" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#fca5a5">OLD: Corporate Lock-in Hell</text>
                        <text x="110" y="215" fontFamily="Arial, sans-serif" fontSize="8" fill="#fca5a5">git add . && git commit -m "fix stuff"</text>
                        <text x="110" y="230" fontFamily="Arial, sans-serif" fontSize="8" fill="#fca5a5">Pray it doesn't break production</text>
                        <text x="110" y="245" fontFamily="Arial, sans-serif" fontSize="8" fill="#fca5a5">Result: Garbage git history 😭</text>
                        
                        <rect x="400" y="180" width="250" height="80" fill="#064e3b" stroke="#10b981" strokeWidth="1" rx="5"/>
                        <text x="525" y="200" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#6ee7b7">NEW: Rebel Paradise</text>
                        <text x="410" y="215" fontFamily="Arial, sans-serif" fontSize="8" fill="#6ee7b7">Plan commits → Code → Drag → Done</text>
                        <text x="410" y="230" fontFamily="Arial, sans-serif" fontSize="8" fill="#6ee7b7">Buttler handles everything</text>
                        <text x="410" y="245" fontFamily="Arial, sans-serif" fontSize="8" fill="#6ee7b7">Result: Clean commits, happy devs 🎉</text>
                      </svg>
                    </div>
                  </div>
                )}

                {/* Grblpoo Board for automation */}
                {activeFeature === 'automation' && (
                  <div className="glass-effect rounded-2xl p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      Grblpoo Board Preview
                    </h3>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Drag cards to deploy - Buttler handles the git magic
                    </div>
                    <div className="w-full overflow-x-auto">
                      <svg width="100%" height="200" viewBox="0 0 600 200" className="min-w-[500px]">
                        {/* Simplified board lanes */}
                        <rect x="20" y="20" width="80" height="20" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" rx="3"/>
                        <text x="60" y="32" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#475569">📋 BACKLOG</text>
                        
                        <rect x="120" y="20" width="80" height="20" fill="#fef3c7" stroke="#fbbf24" strokeWidth="1" rx="3"/>
                        <text x="160" y="32" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#92400e">🔥 ACTIVE</text>
                        
                        <rect x="220" y="20" width="80" height="20" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="3"/>
                        <text x="260" y="32" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#1d4ed8">🧪 TESTING</text>
                        
                        <rect x="320" y="20" width="80" height="20" fill="#f3e8ff" stroke="#8b5cf6" strokeWidth="1" rx="3"/>
                        <text x="360" y="32" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#6d28d9">✅ READY</text>
                        
                        <rect x="420" y="20" width="80" height="20" fill="#10b981" stroke="#059669" strokeWidth="2" rx="3"/>
                        <text x="460" y="32" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="white">🚀 DEPLOY</text>
                        
                        {/* Sample cards */}
                        <rect x="25" y="50" width="70" height="40" fill="white" stroke="#cbd5e1" strokeWidth="1" rx="3"/>
                        <text x="60" y="62" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="bold" fill="#1e293b">Fix pricing page</text>
                        <text x="30" y="72" fontFamily="Arial, sans-serif" fontSize="6" fill="#64748b">Commits:</text>
                        <text x="30" y="80" fontFamily="Arial, sans-serif" fontSize="5" fill="#10b981">• feat: rebel pricing</text>
                        <text x="30" y="86" fontFamily="Arial, sans-serif" fontSize="5" fill="#10b981">• fix: remove BS</text>
                        
                        <rect x="125" y="50" width="70" height="40" fill="white" stroke="#f59e0b" strokeWidth="2" rx="3"/>
                        <text x="160" y="62" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="bold" fill="#1e293b">Visual assets</text>
                        <text x="130" y="72" fontFamily="Arial, sans-serif" fontSize="6" fill="#64748b">In progress...</text>
                        <text x="130" y="80" fontFamily="Arial, sans-serif" fontSize="5" fill="#10b981">✅ Charts done</text>
                        <text x="130" y="86" fontFamily="Arial, sans-serif" fontSize="5" fill="#f59e0b">⚠️ Integration</text>
                        
                        <rect x="325" y="50" width="70" height="40" fill="white" stroke="#8b5cf6" strokeWidth="2" rx="3"/>
                        <text x="360" y="62" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="bold" fill="#1e293b">Features purge</text>
                        <text x="330" y="72" fontFamily="Arial, sans-serif" fontSize="6" fill="#64748b">Ready to deploy!</text>
                        <text x="330" y="80" fontFamily="Arial, sans-serif" fontSize="5" fill="#10b981">✅ Corp BS killed</text>
                        <text x="330" y="86" fontFamily="Arial, sans-serif" fontSize="5" fill="#8b5cf6">Drag me → </text>
                        
                        {/* Deploy zone magic */}
                        <text x="460" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#059669" fontWeight="bold">✨ Magic Zone ✨</text>
                        <text x="460" y="85" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="6" fill="#047857">Buttler commits</text>
                        <text x="460" y="93" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="6" fill="#047857">& deploys for you</text>
                        
                        {/* Arrow showing movement */}
                        <path d="M 395 70 Q 405 65 420 70" stroke="#ef4444" strokeWidth="2" fill="none"/>
                        <polygon points="415,68 420,70 415,72" fill="#ef4444"/>
                        
                        <text x="300" y="130" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#6b7280">
                          Plan commits in brief → Code → Drag to deploy → Buttler handles git magic
                        </text>
                      </svg>
                    </div>
                  </div>
                )}

                {/* Default features and use cases for other tabs */}
                {activeFeature !== 'automation' && (
                  <>
                    <div className="glass-effect rounded-2xl p-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        Core Features
                      </h3>
                      <div className="space-y-3">
                        {currentFeature.features.map((feature, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="glass-effect rounded-2xl p-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        Use Cases
                      </h3>
                      <div className="space-y-3">
                        {currentFeature.useCases.map((useCase, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700 dark:text-gray-300 text-sm">{useCase}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Why Rebels Ship Faster */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container-max">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Why Rebels Ship 490x Faster
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                It's not magic. It's the absence of corporate committees, approval workflows, and meetings about meetings.
              </p>
            </div>
            
            <div className="w-full overflow-x-auto mb-8">
              <svg width="100%" height="400" viewBox="0 0 700 400" className="min-w-[600px]">
                <defs>
                  <linearGradient id="corpBar" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#7f1d1d', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#450a0a', stopOpacity:1}} />
                  </linearGradient>
                  <linearGradient id="rebelBar" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#059669', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#064e3b', stopOpacity:1}} />
                  </linearGradient>
                  <filter id="shadow">
                    <feDropShadow dx="2" dy="2" stdDeviation="2" floodOpacity="0.3"/>
                  </filter>
                </defs>
                
                {/* Chart background */}
                <rect x="80" y="50" width="500" height="250" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
                
                {/* Y-axis */}
                <line x1="80" y1="50" x2="80" y2="300" stroke="#374151" strokeWidth="2"/>
                <text x="30" y="175" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fill="#374151" transform="rotate(-90 30 175)">Deployments per Month</text>
                
                {/* Y-axis labels */}
                <text x="75" y="295" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="9" fill="#6b7280">0</text>
                <text x="75" y="250" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="9" fill="#6b7280">50</text>
                <text x="75" y="200" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="9" fill="#6b7280">100</text>
                <text x="75" y="150" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="9" fill="#6b7280">150</text>
                <text x="75" y="60" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="9" fill="#6b7280">200+</text>
                
                {/* X-axis */}
                <line x1="80" y1="300" x2="580" y2="300" stroke="#374151" strokeWidth="2"/>
                
                {/* Corporate bar (pathetically small) */}
                <rect x="180" y="297" width="60" height="3" fill="url(#corpBar)" stroke="#7f1d1d" strokeWidth="1"/>
                <text x="210" y="320" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#7f1d1d">Corporate</text>
                <text x="210" y="335" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#6b7280">"Agile" Team</text>
                
                {/* Corporate stats */}
                <text x="250" y="285" fontFamily="Arial, sans-serif" fontSize="8" fill="#7f1d1d">0.3 deploys/month</text>
                <text x="250" y="275" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">• 6-week approval cycle</text>
                <text x="250" y="265" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">• 47 stakeholders</text>
                <text x="250" y="255" fontFamily="Arial, sans-serif" fontSize="7" fill="#dc2626">• Usually breaks production</text>
                
                {/* Rebel bar (massive) */}
                <rect x="400" y="70" width="60" height="230" fill="url(#rebelBar)" stroke="#059669" strokeWidth="2"/>
                <text x="430" y="320" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#059669">Rebels</text>
                <text x="430" y="335" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#6b7280">Grblpoo + Buttler</text>
                
                {/* Rebel stats */}
                <text x="340" y="75" fontFamily="Arial, sans-serif" fontSize="8" fill="#059669">147 deploys/month</text>
                <text x="320" y="90" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">• Drag card → Deploy</text>
                <text x="320" y="100" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">• 5-minute cycle time</text>
                <text x="320" y="110" fontFamily="Arial, sans-serif" fontSize="7" fill="#10b981">• Zero committees</text>
                
                {/* Scale break indicator */}
                <path d="M 470 55 L 490 65 L 470 75 L 490 85" stroke="#ef4444" strokeWidth="2" fill="none"/>
                <text x="495" y="70" fontFamily="Arial, sans-serif" fontSize="6" fill="#ef4444">Scale broken</text>
                <text x="495" y="80" fontFamily="Arial, sans-serif" fontSize="6" fill="#ef4444">by awesomeness</text>
                
                {/* Process comparison */}
                <rect x="100" y="350" width="200" height="30" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1" rx="3"/>
                <text x="200" y="365" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#7f1d1d">Corporate Process:</text>
                <text x="200" y="375" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">Plan → Meet → Approve → Meet → Deploy → Break → Meet</text>
                
                <rect x="350" y="350" width="200" height="30" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" rx="3"/>
                <text x="450" y="365" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#059669">Rebel Process:</text>
                <text x="450" y="375" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fill="#6b7280">Code → Drag → Ship (while drinking coffee ☕)</text>
              </svg>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="glass-effect rounded-2xl p-6 bg-red-50 dark:bg-red-900/20">
                <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-4">Corporate Reality</h3>
                <ul className="space-y-2 text-sm text-red-600 dark:text-red-400">
                  <li>• Average features per year: 2.1</li>
                  <li>• Time spent in meetings: 68%</li>
                  <li>• Developer satisfaction: 1.3/10</li>
                  <li>• Friday deploys: Banned by policy</li>
                  <li>• Production incidents: Daily occurrence</li>
                </ul>
              </div>
              
              <div className="glass-effect rounded-2xl p-6 bg-green-50 dark:bg-green-900/20">
                <h3 className="text-lg font-semibold text-green-700 dark:text-green-300 mb-4">Rebel Results</h3>
                <ul className="space-y-2 text-sm text-green-600 dark:text-green-400">
                  <li>• Features shipped: Lost count</li>
                  <li>• Time in meetings: 0%</li>
                  <li>• Developer happiness: 11/10</li>
                  <li>• Friday deploys: Why not?</li>
                  <li>• Production incidents: 404 not found</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* All Features Overview */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Tools That Actually Work
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                No committees designed these. No focus groups approved them. Just tools built by people who actually code.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {Object.values(features).map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.id}
                    className="glass-effect rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                    onClick={() => setActiveFeature(feature.id)}
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {feature.description}
                    </p>
                    <div className="text-primary-600 dark:text-primary-400 text-sm font-medium">
                      Learn more →
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Ready to Escape Corporate Lock-in Hell?
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Let's build something together. No trials, no demos, no sales calls. Just two rebels making tools that work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  Let's Talk
                </button>
                <button className="btn-secondary">
                  See Our Story
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default FeaturesPage;