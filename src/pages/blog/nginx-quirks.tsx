import React from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Clock, User, ArrowLeft, BookOpen } from 'lucide-react';

const NginxQuirksPost: React.FC = () => {
  return (
    <Layout
      title="Nginx Quirks: The Stuff the Docs Don't Tell You - Idunworks Blog"
      description="Nginx is everywhere, but its behavior is... unique. Here are the gotchas that cost us hours so they don't cost you."
    >
      <div className="pt-16">
        <article className="section-padding bg-white dark:bg-gray-900">
          <div className="container-max">
            <div className="max-w-4xl mx-auto">
              {/* Back Link */}
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              {/* Header */}
              <header className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
                    DevOps
                  </span>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    12 min read
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Nginx Quirks: The Stuff the Docs Don't Tell You
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Nginx is everywhere, but its behavior is... unique. Here are the gotchas that cost us hours so they don't cost you.
                </p>

                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <User className="w-4 h-4" />
                  <span>Tibbe & Brett</span>
                  <span>•</span>
                  <time>February 19, 2026</time>
                </div>
              </header>

              {/* Content */}
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p>Nginx powers half the internet. It's fast, reliable, and occasionally infuriating.</p>
                
                <p>After wrestling with Nginx configurations for 15+ years, here are the quirks that burned us so they don't burn you.</p>

                <h2>Symlinks: They're Bookmarks, Not Shortcuts</h2>
                
                <p>If you come from Windows or macOS, you think of symlinks as "shortcuts to files." That's not how Nginx sees them.</p>
                
                <p>Linux folks know: symlinks are more like bookmarks that point to the actual location. Nginx follows those bookmarks, and that changes everything.</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Your site structure
/var/www/mysite -> /var/www/releases/v1.2.3
/var/www/releases/v1.2.3/index.html`}
                </pre>

                <p>When Nginx serves files, it resolves the symlink first. Your logs show <code>/var/www/releases/v1.2.3/index.html</code>, not <code>/var/www/mysite/index.html</code>.</p>
                
                <p><strong>Why this matters:</strong> Security rules, file permissions, and path-based logic all use the <em>resolved</em> path, not the symlink path.</p>

                <h2>Location Blocks: Order Is Everything (Sometimes)</h2>
                
                <p>Nginx doesn't process location blocks in the order you write them. It has its own priority system:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# This doesn't work like you think
location /api/ {
    proxy_pass http://backend;
}

location /api/health {
    return 200 "OK";
}`}
                </pre>

                <p>The <code>/api/health</code> request hits the first block, not the second. Why? Prefix matches (<code>/api/</code>) are processed before exact matches when they're longer.</p>
                
                <p><strong>Fix it with specificity:</strong></p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Exact match wins
location = /api/health {
    return 200 "OK";
}

location /api/ {
    proxy_pass http://backend;
}`}
                </pre>

                <h2>try_files: More Powerful Than You Think</h2>
                
                <p>Most people use <code>try_files</code> for SPAs:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`try_files $uri $uri/ /index.html;`}
                </pre>

                <p>But it can do much more:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Serve static files, fall back to app, then 404
try_files $uri @app =404;

location @app {
    proxy_pass http://backend;
}`}
                </pre>

                <p>The <code>@app</code> syntax creates a named location. Use it for complex fallback logic.</p>

                <h2>The Trailing Slash Trap</h2>
                
                <p>This catches everyone:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# These are DIFFERENT to Nginx
location /api {
    proxy_pass http://backend;
}

location /api/ {
    proxy_pass http://backend/;
}`}
                </pre>

                <p>Request to <code>/api/users</code>:</p>
                <ul>
                  <li>First block: proxies to <code>http://backend/users</code> ❌</li>
                  <li>Second block: proxies to <code>http://backend/api/users</code> ✅</li>
                </ul>
                
                <p><strong>Rule:</strong> Match your location and proxy_pass trailing slashes.</p>

                <h2>What We Learned the Hard Way</h2>
                
                <p>After years of Nginx surprises:</p>
                <ul>
                  <li><strong>Test your config:</strong> <code>nginx -t</code> catches syntax, not logic errors.</li>
                  <li><strong>Reload, don't restart:</strong> <code>nginx -s reload</code> keeps connections alive.</li>
                  <li><strong>Monitor worker processes:</strong> If they're restarting, you have memory leaks or crashes.</li>
                  <li><strong>Use upstream blocks:</strong> They enable health checks and load balancing.</li>
                  <li><strong>Keep configs simple:</strong> Complex rules breed subtle bugs.</li>
                </ul>

                <p>Nginx is powerful. These quirks are the price of that power. Now you know what to watch for.</p>
              </div>

              {/* Call to Action */}
              <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Need help with your Nginx setup?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We've debugged hundreds of Nginx configurations. Let us save you the headaches.
                    </p>
                    <Link href="/contact" className="btn-primary inline-block">
                      Get Expert Help
                    </Link>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Nginx making your life difficult? You're not alone.
                  </div>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
                  >
                    Read More Posts
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </Link>
                </div>
              </footer>
            </div>
          </div>
        </article>
      </div>
    </Layout>
  );
};

export default NginxQuirksPost;