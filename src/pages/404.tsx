import React from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <Layout
      title="Page Not Found - Idunworks"
      description="The page you're looking for doesn't exist."
    >
      <div className="min-h-screen flex items-center justify-center gradient-bg">
        <div className="container-max px-4">
          <div className="text-center max-w-2xl mx-auto">
            {/* Large 404 */}
            <div className="mb-8">
              <h1 className="text-9xl sm:text-[12rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600 leading-none">
                404
              </h1>
            </div>

            {/* Error Message */}
            <div className="space-y-6 mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Oops! Page Not Found
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                The page you're looking for doesn't exist or has been moved. 
                Don't worry, let's get you back on track.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/" className="btn-primary group">
                <Home className="mr-2 w-4 h-4" />
                Back to Home
              </Link>
              <button 
                onClick={() => window.history.back()} 
                className="btn-secondary group"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Go Back
              </button>
            </div>

            {/* Popular Links */}
            <div className="glass-effect rounded-2xl p-8 max-w-lg mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center justify-center">
                <Search className="mr-2 w-5 h-5" />
                Popular Pages
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Link 
                  href="/features" 
                  className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-gray-300 text-left"
                >
                  Features & Capabilities
                </Link>
                <Link 
                  href="/pricing" 
                  className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-gray-300 text-left"
                >
                  Pricing Plans
                </Link>
                <Link 
                  href="/about" 
                  className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-gray-300 text-left"
                >
                  About Our Company
                </Link>
                <Link 
                  href="/contact" 
                  className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-gray-300 text-left"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFoundPage;