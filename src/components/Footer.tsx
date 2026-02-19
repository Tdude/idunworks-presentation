import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Github, Twitter, Linkedin, Mail, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '/features' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'Use Cases', href: '/use-cases' },
        { name: 'API Documentation', href: '/docs' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', href: '/about' },
        { name: 'Blog', href: '/blog' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press Kit', href: '/press' },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', href: '/help' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Status', href: '/status' },
        { name: 'Community', href: '/community' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
        { name: 'GDPR', href: '/gdpr' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/idunworks' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/idunworks' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/idunworks' },
    { name: 'Email', icon: Mail, href: 'mailto:hello@idunworks.com' },
  ];

  return (
    <footer className="bg-gray-950 border-t border-white/10">
      <div className="container-max">
        <div className="px-4 sm:px-6 lg:px-8 py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="w-24 h-24  flex items-center justify-center shadow-[0_0_0_1px_rgba(0,255,26,0.08),0_0_28px_rgba(0,255,26,0.20)]">
                  <Image
                    src="/images/logo-idunworks.svg"
                    alt="Idunworks logo"
                    width={150}
                    height={150}
                    priority
                    className="dark:invert dark:brightness-200"
                  />
                </div>
                <span className="text-xl font-bold text-phosphor-200 crt-glow">
                  Idunworks
                </span>
              </Link>
              <p className="text-gray-200/60 text-sm mb-6 max-w-md">
                Revolutionizing how modern businesses operate with our cutting-edge platform. 
                Streamline operations, boost productivity, and scale efficiently.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="text-gray-200/50 hover:text-phosphor-200 hover:crt-glow transition-colors duration-200"
                      aria-label={social.name}
                    >
                      <Icon size={32} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Footer Links */}
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-phosphor-200 uppercase tracking-wider mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-gray-200/60 hover:text-phosphor-200 hover:crt-glow transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-sm font-semibold text-phosphor-200 mb-2">
                  Stay updated
                </h3>
                <p className="text-sm text-gray-200/60">
                  Get the latest news and updates delivered to your inbox.
                </p>
              </div>
              <div className="flex max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-l-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none text-gray-100"
                />
                <button className="px-4 py-2 bg-phosphor-500 hover:bg-phosphor-400 text-gray-950 text-sm font-medium rounded-r-md transition-colors duration-200 shadow-[0_0_0_1px_rgba(0,255,26,0.18),0_0_22px_rgba(0,255,26,0.10)]">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-gray-200/60">
              © {currentYear} Idunworks. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-200/60">
                <Globe size={16} />
                <span>Built with ❤️ globally</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;