import React from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Clock, User, ArrowRight } from 'lucide-react';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: 'devops' | 'webadmin' | 'marketing';
  author: string;
  publishedAt: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: 'the-great-api-wrestling-match-of-2026',
    title: 'The Great API Wrestling Match of 2026',
    excerpt: 'What started as "let\'s quickly set up social media posting" turned into a 12-hour battle with Facebook\'s broken billing, X\'s credit requirements, and LinkedIn\'s bureaucracy. Here\'s what I learned about modern API development.',
    category: 'devops',
    author: 'Tibbe & Buttler',
    publishedAt: '2026-02-22',
    readTime: '15 min'
  },
      {
    slug: 'ai-blackboxing',
    title: 'AI Blackbox Companies',
    excerpt: 'What about you being the board and CEO of every company you know of? To do whatever you like, order your staff to do tedious but efficient work and lean back and be the mastermind of it all? Now you can and here is how.',
    category: 'marketing',
    author: 'Tibbe',
    publishedAt: '2026-02-21',
    readTime: '18 min'
  },
    {
    slug: 'ai-revolution-fallout',
    title: 'The AI Revolution\'s Hidden Fallout: Why Your Codebase is Becoming Unmaintainable',
    excerpt: 'The AI revolution is upon us, but it\'s not all sunshine and rainbows. Here\'s what\'s really happening to our codebases and why you need to pay attention.',
    category: 'devops',
    author: 'Tibbe & Buttler',
    publishedAt: '2026-02-21',
    readTime: '18 min'
  },
  {
    slug: 'fastapi-server-setup',
    title: 'Setting Up a FastAPI Server That Actually Works',
    excerpt: 'Skip the tutorials that break in production. Here\'s how to set up FastAPI properly from day one, from someone who made every mistake first.',
    category: 'devops',
    author: 'Tibbe & Brett',
    publishedAt: '2026-02-19',
    readTime: '18 min'
  },
  {
    slug: 'node-server-deployment',
    title: 'Node Server Deployment: Beyond npm start',
    excerpt: 'Your Express app works on localhost. Here\'s how to make it work everywhere else without the midnight panic calls, from someone who\'s been woken up too many times.',
    category: 'devops',
    author: 'Brett & Tibbe',
    publishedAt: '2026-02-19',
    readTime: '16 min'
  },
  {
    slug: 'nginx-quirks',
    title: 'Nginx Quirks: The Stuff the Docs Don\'t Tell You',
    excerpt: 'Nginx is everywhere, but its behavior is... unique. Here are the gotchas that cost me hours so they don\'t cost you, from 15+ years of Nginx battles.',
    category: 'devops',
    author: 'Tibbe & Brett',
    publishedAt: '2026-02-19',
    readTime: '20 min'
  },
  {
    slug: 'docker-explained',
    title: 'What Is Docker and Why Should You Care?',
    excerpt: 'Containers aren\'t just hype. They solve real problems that bite every developer eventually. Here\'s why Docker matters, from someone who lived through the before times.',
    category: 'devops',
    author: 'Brett & Tibbe',
    publishedAt: '2026-02-19',
    readTime: '14 min'
  },
  {
    slug: 'spotting-seo-spam-expanded',
    title: 'Your Site\'s SEO Needs Work (And Other Lies)',
    excerpt: 'That urgent email about your website\'s SEO problems? It\'s probably spam. Here\'s how to spot the real red flags.',
    category: 'webadmin',
    author: 'Tibbe & Brett',
    publishedAt: '2026-02-19',
    readTime: '9 min'
  },
  {
    slug: '2fa-passwords-matter',
    title: 'Why 2FA and Strong Passwords Actually Matter',
    excerpt: 'Security isn\'t paranoia when the consequences are real. Here\'s why two-factor authentication and password managers are worth the minor inconvenience.',
    category: 'webadmin',
    author: 'Brett & Tibbe',
    publishedAt: '2026-02-19',
    readTime: '13 min'
  },
  {
    slug: 'cmd-z-philosophy',
    title: 'Every Phase of Life Should Have Cmd+Z',
    excerpt: 'Undo isn\'t just a software feature—it\'s a philosophy. Here\'s why our CMS will let you undo anything, and why that matters.',
    category: 'webadmin',
    author: 'Tibbe & Brett',
    publishedAt: '2026-02-19',
    readTime: '10 min'
  },
  {
    slug: 'what-happened-to-wordpress',
    title: 'What Happened to WordPress?',
    excerpt: 'How WordPress went from a simple blogging platform to a corporate-controlled ecosystem designed to lock in unknowing customers.',
    category: 'webadmin',
    author: 'Tibbe & Brett',
    publishedAt: '2026-02-19',
    readTime: '15 min'
  }
];

const categoryColors = {
  devops: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  webadmin: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  marketing: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
};

const categoryLabels = {
  devops: 'DevOps',
  webadmin: 'Web Admin',
  marketing: 'Marketing & Strategy'
};

const BlogPage: React.FC = () => {
  return (
    <Layout
      title="Knowledge Sharing - Idunworks Blog"
      description="Real-world expertise from developers who've been there. DevOps guides, security insights, and lessons learned the hard way."
    >
      <div className="pt-16">
        {/* Hero */}
        <section className="section-padding gradient-bg">
          <div className="container-max">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Knowledge Worth
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                  Sharing
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Real expertise from developers who've been in the trenches. No generic tutorials, 
                no rehashed Stack Overflow answers. Just hard-won knowledge from 15+ years of building (and escaping) corporate platforms.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
                  DevOps Guides
                </span>
                <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">
                  Security Insights
                </span>
                <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                  Platform Escape Stories
                </span>
                <span className="px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full text-sm font-medium">
                  Corporate Survival
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="glass-effect rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[post.category]}`}>
                      {categoryLabels[post.category]}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                      <span>•</span>
                      <time>{new Date(post.publishedAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</time>
                    </div>
                    
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            
            {/* Coming Soon */}
            <div className="text-center mt-16 p-8 glass-effect rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                More Coming Soon
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We're constantly sharing new insights from our work. Subscribe to never miss practical guides 
                that'll save you hours of debugging and frustration.
              </p>
              <button className="btn-primary mt-6">
                Subscribe for Updates
              </button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default BlogPage;