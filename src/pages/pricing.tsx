import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Check, X, Zap, Crown, Building, ArrowRight, HelpCircle } from 'lucide-react';

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  icon: React.ComponentType<any>;
  popular: boolean;
  features: { name: string; included: boolean; tooltip?: string }[];
  limits: {
    users: string;
    workflows: string;
    storage: string;
    apiCalls: string;
  };
  cta: string;
  highlight?: string;
}

const PricingPage: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for small teams getting started with automation',
      monthlyPrice: 29,
      annualPrice: 24,
      icon: Zap,
      popular: false,
      features: [
        { name: 'Basic Workflow Automation', included: true },
        { name: 'Standard Analytics Dashboard', included: true },
        { name: 'Email Support', included: true },
        { name: 'Basic Integrations (50+)', included: true },
        { name: 'Data Export', included: true },
        { name: 'Advanced AI Features', included: false },
        { name: 'Priority Support', included: false },
        { name: 'Custom Integrations', included: false },
        { name: 'Advanced Security', included: false },
        { name: 'Dedicated Account Manager', included: false },
      ],
      limits: {
        users: 'Up to 5 users',
        workflows: '50 active workflows',
        storage: '10 GB storage',
        apiCalls: '10K API calls/month',
      },
      cta: 'Start Free Trial',
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'For growing businesses that need advanced capabilities',
      monthlyPrice: 99,
      annualPrice: 79,
      icon: Crown,
      popular: true,
      highlight: 'Most Popular',
      features: [
        { name: 'Advanced Workflow Automation', included: true },
        { name: 'Full Analytics Suite', included: true },
        { name: 'Priority Email & Chat Support', included: true },
        { name: 'All Integrations (500+)', included: true },
        { name: 'Advanced Data Export & Import', included: true },
        { name: 'AI-Powered Insights', included: true },
        { name: 'Advanced Security Features', included: true },
        { name: 'Custom Workflows', included: true },
        { name: 'API Access', included: true },
        { name: 'Dedicated Account Manager', included: false },
      ],
      limits: {
        users: 'Up to 25 users',
        workflows: '500 active workflows',
        storage: '100 GB storage',
        apiCalls: '100K API calls/month',
      },
      cta: 'Start Free Trial',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For large organizations with complex requirements',
      monthlyPrice: 299,
      annualPrice: 249,
      icon: Building,
      popular: false,
      features: [
        { name: 'Enterprise Workflow Automation', included: true },
        { name: 'Advanced Analytics & BI', included: true },
        { name: '24/7 Phone & Email Support', included: true },
        { name: 'All Integrations + Custom', included: true },
        { name: 'White-label Options', included: true },
        { name: 'Full AI Intelligence Suite', included: true },
        { name: 'Enterprise Security & Compliance', included: true },
        { name: 'Unlimited Custom Workflows', included: true },
        { name: 'Advanced API & Webhooks', included: true },
        { name: 'Dedicated Account Manager', included: true },
      ],
      limits: {
        users: 'Unlimited users',
        workflows: 'Unlimited workflows',
        storage: '1 TB+ storage',
        apiCalls: '1M+ API calls/month',
      },
      cta: 'Contact Sales',
    },
  ];

  const faqs = [
    {
      question: 'Can I change plans anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and billing is prorated.'
    },
    {
      question: 'Do you offer discounts for nonprofits?',
      answer: 'Yes, we offer 50% discounts for qualified nonprofit organizations. Contact our sales team for more information.'
    },
    {
      question: 'What integrations are included?',
      answer: 'We support 500+ popular applications including Salesforce, Slack, Google Workspace, Microsoft 365, and many more.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Absolutely. We use bank-grade encryption and are SOC 2, GDPR, and HIPAA compliant. Your data is always protected.'
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, you can cancel your subscription at any time. No long-term contracts or cancellation fees.'
    },
  ];

  return (
    <Layout
      title="Pricing - Idunworks"
      description="Simple, transparent pricing for businesses of all sizes. Start with our free trial and scale as you grow."
    >
      <div className="pt-16">
        {/* Hero Section */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="text-center max-w-4xl mx-auto mb-12">
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Simple, Transparent
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                  Pricing
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Choose the perfect plan for your business. Start with our free trial and scale as you grow.
                All plans include our core features with no hidden fees.
              </p>
              
              {/* Billing Toggle */}
              <div className="flex items-center justify-center space-x-4">
                <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                  Monthly
                </span>
                <button
                  onClick={() => setIsAnnual(!isAnnual)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    isAnnual ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isAnnual ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                  Annual
                </span>
                {isAnnual && (
                  <span className="ml-2 inline-flex px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    Save 20%
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
                return (
                  <div
                    key={plan.id}
                    className={`relative rounded-3xl p-8 ${
                      plan.popular
                        ? 'ring-2 ring-primary-500 bg-white dark:bg-gray-800 shadow-2xl scale-105'
                        : 'bg-gray-50 dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg'
                    } transition-all duration-300 hover:-translate-y-1`}
                  >
                    {plan.popular && plan.highlight && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="inline-flex px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-primary-600 to-accent-600 text-white">
                          {plan.highlight}
                        </span>
                      </div>
                    )}

                    {/* Plan Header */}
                    <div className="text-center mb-8">
                      <div className={`inline-flex p-3 rounded-2xl mb-4 ${
                        plan.popular ? 'bg-gradient-to-r from-primary-500 to-accent-500' : 'bg-gray-200 dark:bg-gray-700'
                      }`}>
                        <Icon className={`w-6 h-6 ${plan.popular ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {plan.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {plan.description}
                      </p>
                      <div className="flex items-baseline justify-center mb-2">
                        <span className="text-5xl font-bold text-gray-900 dark:text-white">
                          ${price}
                        </span>
                        <span className="text-lg text-gray-600 dark:text-gray-400 ml-1">
                          /month
                        </span>
                      </div>
                      {isAnnual && plan.monthlyPrice !== plan.annualPrice && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          ${plan.monthlyPrice}/month when billed monthly
                        </p>
                      )}
                    </div>

                    {/* Limits */}
                    <div className="mb-8 space-y-2">
                      <div className="text-sm text-gray-600 dark:text-gray-400">{plan.limits.users}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{plan.limits.workflows}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{plan.limits.storage}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{plan.limits.apiCalls}</div>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          {feature.included ? (
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          )}
                          <span className={`text-sm ${
                            feature.included 
                              ? 'text-gray-700 dark:text-gray-300' 
                              : 'text-gray-400 dark:text-gray-500'
                          }`}>
                            {feature.name}
                          </span>
                          {feature.tooltip && (
                            <HelpCircle className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <button
                      className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                        plan.popular
                          ? 'btn-primary'
                          : 'btn-secondary'
                      }`}
                    >
                      {plan.cta}
                      {plan.cta !== 'Contact Sales' && (
                        <ArrowRight className="ml-2 w-4 h-4 inline" />
                      )}
                    </button>

                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
                      {plan.cta === 'Contact Sales' ? 'Custom pricing available' : '14-day free trial • No credit card required'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Compare All Features
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                See exactly what's included in each plan
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-6 overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white">
                      Features
                    </th>
                    {plans.map((plan) => (
                      <th key={plan.id} className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-white">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {plans[0].features.map((feature, index) => (
                    <tr key={index} className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                        {feature.name}
                      </td>
                      {plans.map((plan) => (
                        <td key={plan.id} className="py-3 px-4 text-center">
                          {plan.features[index]?.included ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-400 mx-auto" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Everything you need to know about our pricing
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="glass-effect rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Start your free trial today and see why thousands of businesses choose Idunworks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  Start Free Trial
                </button>
                <button className="btn-secondary">
                  Talk to Sales
                </button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default PricingPage;