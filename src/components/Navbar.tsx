import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  current?: boolean;
}

const navigation: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'Alt Design', href: '/home-wild' },
  { name: 'Features', href: '/features' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', href: '/about' },
  { name: 'Pricing', href: '/pricing' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isCurrentPath = (href: string) => {
    return router.pathname === href;
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'glass-effect shadow-lg dark:border-b dark:border-white/10' : 'bg-transparent'
    }`}>
      <div className="container-max">
        <div className="relative flex items-center justify-between h-24 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-24 h-24 bg-gradient-to-br from-phosphor-400 to-phosphor-600 rounded-2xl flex items-center justify-center shadow-[0_0_0_1px_rgba(0,255,26,0.18),0_0_28px_rgba(0,255,26,0.10)]">
                <Image
                  src="/images/logo-idunworks.svg"
                  alt="Idunworks logo"
                  width={68}
                  height={68}
                  priority
                />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-phosphor-200 crt-glow">
                Idunworks
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isCurrentPath(item.href)
                      ? 'text-primary-600 dark:text-phosphor-200 bg-primary-50 dark:bg-white/5 dark:shadow-[0_0_0_1px_rgba(0,255,26,0.12),0_0_22px_rgba(0,255,26,0.10)] dark:crt-glow'
                      : 'text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-phosphor-200 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/contact" className="btn-primary">
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-phosphor-200 hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'
      }`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-effect border-t border-gray-200 dark:border-white/10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                isCurrentPath(item.href)
                  ? 'text-primary-600 dark:text-phosphor-200 bg-primary-50 dark:bg-white/5 dark:shadow-[0_0_0_1px_rgba(0,255,26,0.12),0_0_22px_rgba(0,255,26,0.10)] dark:crt-glow'
                  : 'text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-phosphor-200 hover:bg-gray-100 dark:hover:bg-white/5'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4">
            <Link
              href="/contact"
              className="block w-full text-center btn-primary"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;