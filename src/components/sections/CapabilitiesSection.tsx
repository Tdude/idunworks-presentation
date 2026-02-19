import React, { useState } from 'react';
import { 
  Database, 
  Workflow, 
  Brain, 
  Target,
  TrendingUp,
  Shield,
  CheckCircle
} from 'lucide-react';

interface Capability {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  features: string[];
  stats: { value: string; label: string }[];
}

interface CapabilitiesSectionProps {
  variant?: 'default' | 'wild';
}

const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ variant = 'default' }) => {
  const [activeTab, setActiveTab] = useState('automation');
  const isWild = variant === 'wild';

  const capabilities: Record<string, Capability> = {
    automation: {
      id: 'automation',
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Eliminate repetitive tasks and streamline complex processes with intelligent automation workflows.',
      features: [
        'Visual workflow builder with drag-and-drop interface',
        'Pre-built templates for common business processes',
        'Smart triggers and conditional logic',
        'Real-time monitoring and error handling',
        'Integration with 500+ popular applications'
      ],
      stats: [
        { value: '85%', label: 'Time Saved' },
        { value: '500+', label: 'Integrations' },
        { value: '99.9%', label: 'Reliability' }
      ]
    },
    analytics: {
      id: 'analytics',
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Transform data into actionable insights with our powerful analytics and reporting platform.',
      features: [
        'Real-time dashboard with customizable widgets',
        'Predictive analytics powered by machine learning',
        'Automated report generation and scheduling',
        'Interactive data visualization tools',
        'Advanced filtering and drill-down capabilities'
      ],
      stats: [
        { value: '10x', label: 'Faster Insights' },
        { value: '95%', label: 'Accuracy' },
        { value: '24/7', label: 'Real-time' }
      ]
    },
    ai: {
      id: 'ai',
      icon: Brain,
      title: 'AI-Powered Intelligence',
      description: 'Leverage artificial intelligence to enhance decision-making and automate complex tasks.',
      features: [
        'Natural language processing for document analysis',
        'Predictive modeling for forecasting and planning',
        'Intelligent recommendations and suggestions',
        'Automated content generation and optimization',
        'Computer vision for image and video processing'
      ],
      stats: [
        { value: '40%', label: 'Better Decisions' },
        { value: '60%', label: 'Cost Reduction' },
        { value: '3x', label: 'Productivity' }
      ]
    },
    security: {
      id: 'security',
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Protect your business with bank-grade security and comprehensive compliance features.',
      features: [
        'End-to-end encryption for data in transit and at rest',
        'Multi-factor authentication and SSO integration',
        'Role-based access control with granular permissions',
        'Automated compliance reporting and auditing',
        'Real-time threat detection and response'
      ],
      stats: [
        { value: '100%', label: 'Compliant' },
        { value: '0', label: 'Breaches' },
        { value: 'ISO27001', label: 'Certified' }
      ]
    }
  };

  const tabs = [
    { id: 'automation', label: 'Automation', icon: Workflow },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'ai', label: 'AI Intelligence', icon: Brain },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  const activeCapability = capabilities[activeTab];
  const ActiveIcon = activeCapability.icon;

  return (
    <section className={isWild ? 'section-padding bg-gray-950' : 'section-padding gradient-bg'}>
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={isWild ? 'font-display text-4xl sm:text-5xl font-bold text-white mb-6 tracking-[-0.02em]' : 'text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6'}>
            Platform
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
              Capabilities
            </span>
          </h2>
          <p className={isWild ? 'text-xl text-gray-200/80 leading-relaxed' : 'text-xl text-gray-600 dark:text-gray-300 leading-relaxed'}>
            Explore the powerful features that make our platform the choice for modern businesses.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-12">
          <div className={isWild ? 'flex p-1 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10' : 'flex p-1 bg-white/50 dark:bg-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-200 dark:border-gray-700'}>
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? (isWild ? 'bg-white/10 text-primary-300 shadow-lg' : 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-lg')
                      : (isWild ? 'text-gray-200/70 hover:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200')
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Capability Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Icon and Title */}
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl">
                <ActiveIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className={isWild ? 'font-display text-3xl font-bold text-white tracking-[-0.02em]' : 'text-3xl font-bold text-gray-900 dark:text-white'}>
                  {activeCapability.title}
                </h3>
                <p className={isWild ? 'text-gray-200/75 mt-2' : 'text-gray-600 dark:text-gray-300 mt-2'}>
                  {activeCapability.description}
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {activeCapability.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className={isWild ? 'text-gray-200/80' : 'text-gray-700 dark:text-gray-300'}>{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4">
              {activeCapability.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary-600 dark:text-primary-400">
                    {stat.value}
                  </div>
                  <div className={isWild ? 'text-sm text-gray-200/60 font-medium' : 'text-sm text-gray-600 dark:text-gray-400 font-medium'}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className={isWild ? 'rounded-2xl p-8 shadow-2xl backdrop-blur-sm bg-white/5 border border-white/10' : 'glass-effect rounded-2xl p-8 shadow-2xl'}>
              {/* Mock Interface Based on Active Tab */}
              {activeTab === 'automation' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className={isWild ? 'font-semibold text-white' : 'font-semibold text-gray-900 dark:text-white'}>Workflow Builder</h4>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-blue-500 rounded"></div>
                      <div className={isWild ? 'h-0.5 bg-white/15 flex-1' : 'h-0.5 bg-gray-300 flex-1'}></div>
                      <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded"></div>
                      <div className={isWild ? 'h-0.5 bg-white/15 flex-1' : 'h-0.5 bg-gray-300 flex-1'}></div>
                      <div className="w-4 h-4 bg-purple-500 rounded"></div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'analytics' && (
                <div className="space-y-4">
                  <h4 className={isWild ? 'font-semibold text-white' : 'font-semibold text-gray-900 dark:text-white'}>Analytics Dashboard</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded opacity-80"></div>
                    <div className="h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded opacity-60"></div>
                  </div>
                  <div className={isWild ? 'h-20 bg-gradient-to-t from-white/10 to-transparent rounded' : 'h-20 bg-gradient-to-t from-gray-200 to-transparent dark:from-gray-700 rounded'}></div>
                </div>
              )}
              
              {activeTab === 'ai' && (
                <div className="space-y-4">
                  <h4 className={isWild ? 'font-semibold text-white' : 'font-semibold text-gray-900 dark:text-white'}>AI Assistant</h4>
                  <div className="space-y-2">
                    <div className="flex justify-end">
                      <div className="bg-primary-500 text-white px-3 py-2 rounded-lg text-sm max-w-xs">
                        Analyze Q4 sales data
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className={isWild ? 'bg-white/10 px-3 py-2 rounded-lg text-sm max-w-xs text-gray-200/85' : 'bg-gray-200 dark:bg-gray-600 px-3 py-2 rounded-lg text-sm max-w-xs'}>
                        Based on the data, Q4 shows 23% growth...
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'security' && (
                <div className="space-y-4">
                  <h4 className={isWild ? 'font-semibold text-white' : 'font-semibold text-gray-900 dark:text-white'}>Security Center</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className={isWild ? 'flex items-center space-x-2 p-2 bg-green-900/20 border border-white/10 rounded' : 'flex items-center space-x-2 p-2 bg-green-100 dark:bg-green-900/30 rounded'}>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className={isWild ? 'text-xs text-gray-200/80' : 'text-xs'}>SSL Active</span>
                    </div>
                    <div className={isWild ? 'flex items-center space-x-2 p-2 bg-green-900/20 border border-white/10 rounded' : 'flex items-center space-x-2 p-2 bg-green-100 dark:bg-green-900/30 rounded'}>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className={isWild ? 'text-xs text-gray-200/80' : 'text-xs'}>MFA Enabled</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;