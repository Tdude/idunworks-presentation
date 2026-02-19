import React from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Clock, User, ArrowLeft, BookOpen } from 'lucide-react';

const NginxQuirksPost: React.FC = () => {
  return (
    <Layout
      title="Nginx Quirks: The Stuff the Docs Don't Tell You - Idunworks Blog"
      description="Nginx is everywhere, but its behavior is... unique. Here are the gotchas that cost me hours so they don't cost you, from 15+ years of Nginx battles."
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
                    16 min read
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Nginx Quirks: The Stuff the Docs Don't Tell You
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Nginx is everywhere, but its behavior is... unique. Here are the gotchas that cost me hours so they don't cost you, from 15+ years of Nginx battles.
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
                <p>I have a love-hate relationship with Nginx. It powers 30% of the web, it's incredibly fast, and it's saved my bacon more times than I can count. It's also driven me to the edge of madness with its... unique interpretation of how web servers should behave.</p>

                <p>After 15+ years of wrestling with Nginx configurations, I've learned that the docs tell you what Nginx <em>should</em> do, but they don't warn you about what it <em>actually</em> does. The devil, as they say, is in the details.</p>

                <p>Here are the quirks that burned me so they don't burn you.</p>

                <h2>The Great Symlink Revelation</h2>

                <p>Let me start with the one that cost me the most time. It was 2015, and I was deploying a Ruby on Rails app using Capistrano. Standard deployment: symlink the current release to <code>/var/www/myapp/current</code>.</p>

                <p>Everything worked perfectly until I noticed something weird in my access logs. Instead of logging requests to <code>/var/www/myapp/current/public/assets/style.css</code>, Nginx was logging <code>/var/www/myapp/releases/20150312153045/public/assets/style.css</code>.</p>

                <p>At first, I thought it was just a logging quirk. But then file permissions started breaking. Security rules weren't matching. Path-based logic was failing.</p>

                <p>That's when I learned the hard truth: <strong>Nginx resolves symlinks before processing requests.</strong></p>

                <p>If you come from Windows or macOS, you think of symlinks as "shortcuts to files." They're visual conveniences that point to the real location. That's not how Linux (and therefore Nginx) sees them.</p>

                <p>In Linux, symlinks are more like bookmarks. They contain the actual path to the target file. When Nginx encounters a symlink, it follows that bookmark and uses the resolved path for everything: logging, security rules, location matching, everything.</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Your deployment structure
/var/www/myapp/current -> /var/www/myapp/releases/v1.2.3
/var/www/myapp/releases/v1.2.3/index.html

# What you expect to see in logs:
GET /var/www/myapp/current/index.html

# What you actually see:
GET /var/www/myapp/releases/v1.2.3/index.html`}
                </pre>

                <p><strong>Why this matters:</strong></p>
                <ul>
                  <li><strong>Security rules</strong> based on file paths use the resolved path, not the symlink path</li>
                  <li><strong>Location blocks</strong> that match on file paths need to account for the real paths</li>
                  <li><strong>Access logs</strong> show the resolved paths, which can break log parsing tools</li>
                  <li><strong>SSL certificate paths</strong> get resolved, which can cause issues with cert renewals</li>
                </ul>

                <p>I spent an entire weekend debugging why my SSL certificate wasn't updating after renewal. Turns out, the symlink to the cert file was getting resolved to an old path that no longer existed after the cert renewal process.</p>

                <h2>Location Blocks: Order Is Everything (Sometimes)</h2>

                <p>This one bit me hard when I was trying to set up a health check endpoint that bypassed authentication. Seemed simple enough:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# What I thought would work
location /api/ {
    proxy_pass http://backend;
    # Authentication middleware
}

location /api/health {
    return 200 "OK";
    # No authentication needed
}`}
                </pre>

                <p>Requests to <code>/api/health</code> kept hitting the first block and getting proxied to the backend with authentication. I thought location blocks were processed in order, but Nginx has its own priority system that doesn't match the order you write them.</p>

                <p>Here's how Nginx actually processes location blocks:</p>

                <ol>
                  <li><strong>Exact matches</strong> (<code>= /path</code>) - highest priority</li>
                  <li><strong>Regex matches</strong> (<code>~ /pattern</code>) - processed in order until first match</li>
                  <li><strong>Prefix matches</strong> (<code>/path</code>) - longest match wins, not first match</li>
                </ol>

                <p>My <code>/api/</code> prefix was longer than <code>/api</code>, so it matched first. The fix:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Exact match wins over prefix matches
location = /api/health {
    return 200 "OK";
}

location /api/ {
    proxy_pass http://backend;
}`}
                </pre>

                <p>I've seen developers spend hours debugging why their API routes aren't working, only to discover it's a location block ordering issue. Learn the priority system, save yourself the headache.</p>

                <h2>The try_files Trap</h2>

                <p>Everyone knows <code>try_files</code> for SPAs:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`try_files $uri $uri/ /index.html;`}
                </pre>

                <p>But I learned that <code>try_files</code> is much more powerful—and dangerous—than most people realize.</p>

                <p>I was building a system that served static files if they existed, otherwise proxied to a backend API. My first attempt:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`location / {
    try_files $uri $uri/ @backend;
}

location @backend {
    proxy_pass http://api-server;
}`}
                </pre>

                <p>This worked great until I realized that <code>try_files</code> can trigger infinite internal redirects if you're not careful. If your backend returns a 404 for a directory path, Nginx will try <code>$uri/</code> again, which can create loops.</p>

                <p>The safer pattern I learned:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`location / {
    try_files $uri @backend;
}

location @backend {
    proxy_pass http://api-server;
}

# Handle directories separately if needed
location ~ /$ {
    try_files $uri @backend;
}`}
                </pre>

                <p>Named locations (<code>@backend</code>) are your friend. They're explicit, predictable, and don't create weird edge cases.</p>

                <h2>The Trailing Slash Nightmare</h2>

                <p>This is the one that makes experienced developers weep. I learned it the hard way when setting up a reverse proxy:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# These are COMPLETELY DIFFERENT to Nginx
location /api {
    proxy_pass http://backend;
}

location /api/ {
    proxy_pass http://backend/;
}`}
                </pre>

                <p>A request to <code>/api/users</code> behaves differently depending on which block matches:</p>

                <ul>
                  <li><strong>First block:</strong> Proxies to <code>http://backend/api/users</code></li>
                  <li><strong>Second block:</strong> Proxies to <code>http://backend/users</code></li>
                </ul>

                <p>I spent three hours debugging why my API routes were returning 404s. The backend was receiving <code>/api/users</code> instead of <code>/users</code> because I had mismatched trailing slashes.</p>

                <p><strong>The rule:</strong> Match your location and proxy_pass trailing slashes. If location ends with <code>/</code>, proxy_pass should too.</p>

                <p>I now have a checklist I run through for every reverse proxy configuration:</p>
                <ul>
                  <li>Location pattern matches expected URLs</li>
                  <li>Trailing slashes are consistent</li>
                  <li>Backend receives the expected path</li>
                  <li>Test with both <code>/path</code> and <code>/path/</code> requests</li>
                </ul>

                <h2>Proxy Headers: The Devils in the Details</h2>

                <p>Most Nginx tutorials mention setting proxy headers, but they don't explain why they're critical or what happens when you get them wrong.</p>

                <p>I learned this when my backend application started logging every request as coming from <code>127.0.0.1</code>. CORS was breaking because the backend couldn't identify the real origin. SSL redirects weren't working because the backend thought every request was HTTP.</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# These headers are not optional
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header X-Forwarded-Host $host;
proxy_set_header X-Forwarded-Port $server_port;`}
                </pre>

                <p><strong>What each header does:</strong></p>
                <ul>
                  <li><strong><code>Host</code>:</strong> The original Host header from the client</li>
                  <li><strong><code>X-Real-IP</code>:</strong> The actual client IP address</li>
                  <li><strong><code>X-Forwarded-For</code>:</strong> Chain of proxy IPs (supports multiple proxies)</li>
                  <li><strong><code>X-Forwarded-Proto</code>:</strong> Original protocol (HTTP or HTTPS)</li>
                  <li><strong><code>X-Forwarded-Host</code>:</strong> Original host header</li>
                  <li><strong><code>X-Forwarded-Port</code>:</strong> Original port</li>
                </ul>

                <p>Without these headers, your backend application lives in a bubble. It can't implement proper security policies, logging, or user experience features.</p>

                <h2>Buffer Sizes: When Big Requests Break</h2>

                <p>Nginx's default buffer sizes are tiny by modern standards. I discovered this when clients started getting random 502 errors, but only for large POST requests.</p>

                <p>The problem: Nginx was rejecting requests larger than 1MB (the default <code>client_max_body_size</code>). Worse, the error messages were cryptic and didn't clearly indicate the issue.</p>

                <p>Here are the buffer settings I use for modern APIs:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Client request limits
client_max_body_size 50M;          # Max request body size
client_body_buffer_size 1M;        # Buffer for request body
client_header_buffer_size 8k;      # Buffer for request headers
large_client_header_buffers 4 16k; # For large headers/cookies

# Proxy buffers
proxy_buffer_size 8k;              # Initial response buffer
proxy_buffers 8 32k;               # Main response buffers
proxy_busy_buffers_size 64k;       # Buffers for sending to client
proxy_temp_file_write_size 64k;    # Temp file chunk size

# Timeouts
proxy_connect_timeout 60s;         # Time to connect to upstream
proxy_send_timeout 60s;            # Time to send request to upstream
proxy_read_timeout 60s;            # Time to read response from upstream`}
                </pre>

                <p>These settings handle most modern applications, but you might need to adjust based on your specific use case. File upload endpoints often need larger <code>client_max_body_size</code>. API endpoints with large JSON payloads need bigger proxy buffers.</p>

                <h2>SSL Configuration That Actually Works</h2>

                <p>SSL in Nginx is straightforward until it isn't. I've spent countless hours debugging certificate issues, TLS handshake failures, and mixed content warnings.</p>

                <p>Here's the SSL configuration I use in production:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`server {
    listen 443 ssl http2;
    server_name example.com;
    
    # Certificate paths (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    
    # Modern SSL settings
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    
    # OCSP stapling
    ssl_stapling on;
    ssl_stapling_verify on;
    ssl_trusted_certificate /etc/letsencrypt/live/example.com/chain.pem;
    
    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options nosniff always;
    add_header X-Frame-Options DENY always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # Your location blocks here
}`}
                </pre>

                <p><strong>Don't forget the HTTP to HTTPS redirect:</strong></p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`server {
    listen 80;
    server_name example.com;
    return 301 https://$server_name$request_uri;
}`}
                </pre>

                <p>I always use 301 (permanent) redirects for HTTP to HTTPS. Search engines and browsers will remember the redirect and skip the HTTP request entirely for future visits.</p>

                <h2>Variables: More Dangerous Than They Look</h2>

                <p>Nginx variables seem simple until you try to use them in complex configurations. I learned this when building a dynamic proxy configuration that routed based on subdomains.</p>

                <p>The trap: Nginx variables are evaluated at request time, but in contexts you might not expect. This can lead to unexpected behavior:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# This doesn't work as expected
map $subdomain $backend {
    api     api-server;
    web     web-server;
    default fallback-server;
}

server {
    server_name ~^(?<subdomain>[^.]+)\.example\.com$;
    
    location / {
        # $backend is evaluated here, but $subdomain might not be set yet
        proxy_pass http://$backend;
    }
}`}
                </pre>

                <p>The fix is to be explicit about variable evaluation:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`server {
    server_name ~^(?<subdomain>[^.]+)\.example\.com$;
    
    location / {
        set $backend_server fallback-server;
        
        if ($subdomain = "api") {
            set $backend_server api-server;
        }
        if ($subdomain = "web") {
            set $backend_server web-server;
        }
        
        proxy_pass http://$backend_server;
    }
}`}
                </pre>

                <p>Yes, everyone says "avoid if in location context," but sometimes it's the clearest solution. Just be careful about the order of operations.</p>

                <h2>Log Debugging That Actually Helps</h2>

                <p>Nginx error logs are notoriously unhelpful by default. I've stared at messages like "upstream prematurely closed connection" for hours without learning anything useful.</p>

                <p>Here's how I configure logging to actually debug issues:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Custom log format with timing data
log_format detailed '$remote_addr - $remote_user [$time_local] '
                   '"$request" $status $body_bytes_sent '
                   '"$http_referer" "$http_user_agent" '
                   'rt=$request_time uct="$upstream_connect_time" '
                   'uht="$upstream_header_time" urt="$upstream_response_time" '
                   'upstream="$upstream_addr" '
                   'host="$host"';

# Per-site access logs
access_log /var/log/nginx/site.log detailed;

# More verbose error logging during debugging
error_log /var/log/nginx/site-error.log debug;`}
                </pre>

                <p>The timing variables are incredibly useful:</p>
                <ul>
                  <li><strong><code>$request_time</code>:</strong> Total request processing time</li>
                  <li><strong><code>$upstream_connect_time</code>:</strong> Time to connect to backend</li>
                  <li><strong><code>$upstream_header_time</code>:</strong> Time to receive response headers</li>
                  <li><strong><code>$upstream_response_time</code>:</strong> Time to receive full response</li>
                </ul>

                <p>When requests are slow, you can immediately see if the problem is network connectivity, backend processing, or response transfer.</p>

                <h2>Rate Limiting: The Right Way</h2>

                <p>Basic rate limiting in Nginx is straightforward, but the edge cases will get you. I learned this when implementing API rate limiting for a SaaS application.</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Define rate limiting zones
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/m;
limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;

# In server block
location /api/ {
    limit_req zone=api burst=20 nodelay;
    # nodelay means excess requests are rejected, not queued
    
    proxy_pass http://backend;
}

location /api/login {
    limit_req zone=login burst=1;
    # No nodelay means requests are queued (with delay)
    
    proxy_pass http://backend;
}`}
                </pre>

                <p><strong>Key points:</strong></p>
                <ul>
                  <li><strong><code>$binary_remote_addr</code></strong> uses less memory than <code>$remote_addr</code></li>
                  <li><strong><code>burst</code></strong> allows temporary spikes above the base rate</li>
                  <li><strong><code>nodelay</code></strong> rejects excess requests immediately vs queuing them</li>
                  <li><strong>Multiple zones</strong> let you have different limits for different endpoints</li>
                </ul>

                <p>The tricky part: rate limiting with load balancers or CDNs. If you're behind CloudFlare, you need to rate limit by <code>$http_cf_connecting_ip</code> instead of <code>$remote_addr</code>.</p>

                <h2>What Breaks in Production (A Horror Story Collection)</h2>

                <p>After 15 years of running Nginx in production, here are the issues that will eventually bite you:</p>

                <p><strong>File descriptor limits.</strong> Nginx runs out of file descriptors under high load, causing connection failures. Increase <code>worker_rlimit_nofile</code> and the system ulimit.</p>

                <p><strong>DNS resolution fails.</strong> If your upstream servers are specified by hostname and DNS fails, Nginx can't route requests. Use IP addresses or implement health checks.</p>

                <p><strong>SSL certificates expire.</strong> Use monitoring to alert before certificates expire. Implement automated renewal with Let's Encrypt.</p>

                <p><strong>Log files fill up disk space.</strong> Implement log rotation with logrotate. Monitor disk usage and set up alerts.</p>

                <p><strong>Worker processes crash silently.</strong> Monitor worker process restarts. Frequent restarts indicate memory issues or segfaults.</p>

                <p><strong>Time zone issues with logs.</strong> Make sure your servers are using UTC for logs, or you'll go insane debugging timezone-related issues.</p>

                <h2>My Nginx Philosophy</h2>

                <p>After years of fighting with Nginx configurations, here's what I've learned:</p>

                <p><strong>Test your config obsessively.</strong> <code>nginx -t</code> checks syntax, but it won't catch logic errors. Test every scenario you can think of.</p>

                <p><strong>Start simple, add complexity gradually.</strong> Begin with basic proxy configurations and add features incrementally. Complex configs are impossible to debug.</p>

                <p><strong>Use named locations for complex logic.</strong> They're more explicit than regex locations and easier to understand.</p>

                <p><strong>Monitor everything.</strong> Nginx fails silently in creative ways. Monitor worker processes, connection counts, response times, and error rates.</p>

                <p><strong>Keep configs version controlled.</strong> Nginx configs are code. Treat them like code with version control, code review, and deployment pipelines.</p>

                <h2>Tools That Save Your Sanity</h2>

                <p>These tools have saved me countless hours of Nginx debugging:</p>

                <p><strong>nginx-test:</strong> Test your configurations against real HTTP requests before deploying.</p>

                <p><strong>nginx-vts:</strong> Virtual host traffic status module for monitoring.</p>

                <p><strong>stub_status:</strong> Built-in module for basic connection statistics.</p>

                <p><strong>access.log analyzers:</strong> Tools like GoAccess or Logstash for understanding traffic patterns.</p>

                <h2>The Nginx Paradox</h2>

                <p>Here's the thing about Nginx: it's simultaneously one of the most reliable and most frustrating pieces of software I've ever worked with.</p>

                <p>It'll serve millions of requests per day without breaking a sweat, but spend three hours refusing to match a simple location block because you forgot a trailing slash.</p>

                <p>It handles complex load balancing, SSL termination, and request routing better than almost anything else, but has quirks that make seasoned engineers question their sanity.</p>

                <p>The key is understanding that Nginx was designed for performance above all else. The quirks aren't bugs—they're the result of architectural decisions made to squeeze every bit of performance out of the system.</p>

                <p>Once you accept that Nginx operates by its own logic, not your assumptions about how web servers should behave, it becomes a powerful ally.</p>

                <p>Just keep these quirks in mind. Your future debugging self will thank you.</p>
              </div>

              {/* Call to Action */}
              <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Need help taming your Nginx configuration?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We've debugged hundreds of Nginx configurations and know all the gotchas. 
                      Let us help you build reliable, performant web infrastructure without the quirks.
                    </p>
                    <Link href="/contact" className="btn-primary inline-block">
                      Get Nginx Expertise
                    </Link>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Nginx driving you to madness? You're not alone.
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