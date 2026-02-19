import React from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Clock, User, ArrowLeft, Lightbulb } from 'lucide-react';

const DockerExplainedPost: React.FC = () => {
  return (
    <Layout
      title="What Is Docker and Why Should You Care? - Idunworks Blog"
      description="Containers aren't just hype. They solve real problems that bite every developer eventually. Here's why Docker matters, from someone who lived through the before times."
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
                    14 min read
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  What Is Docker and Why Should You Care?
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Containers aren't just hype. They solve real problems that bite every developer eventually. Here's why Docker matters, from someone who lived through the before times.
                </p>

                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <User className="w-4 h-4" />
                  <span>Brett & Tibbe</span>
                  <span>•</span>
                  <time>February 19, 2026</time>
                </div>
              </header>

              {/* Content */}
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p>"It works on my machine."</p>

                <p>I must have said this a thousand times in my career. If you've been developing for more than a week, you've said it too. Docker exists to make those four words obsolete.</p>

                <p>But I'm getting ahead of myself. Let me tell you about the dark days before containers.</p>

                <h2>The Nightmare of Pre-Container Deployment (a.k.a. "Just Run The Batch File")</h2>

                <p>Imagine it’s around 2015–2018. We’re at a mid-sized company running a mix of hand-compiled C binaries, PHP web frontends, some legacy daemons, and various background workers — all happily fighting for CPU and ports on the same set of bare-metal production servers.</p>

                <p>Our "deployment process" looked roughly like this:</p>

                <ol>
                  <li>Wait for the build machine to maybe succeed (statistically it crashed or produced broken binaries ~2 out of 3 times — usually some obscure linking issue, missing header, or glibc version mismatch nobody could reproduce locally).</li>
                  <li>Pray the C parts compiled without segfaulting the linker.</li>
                  <li>Once you had something that at least built, copy the artifacts (C binaries, PHP files, configs, shared libs…) to a shared network drive or jump host.</li>
                  <li>Double-click (or ssh + ./) <strong>the infamous batch/PowerShell script</strong> that would:</li>
                  <ul>
                    <li>SSH (or psexec, or whatever horror we were using that week) into ~4+4 production servers in parallel. At least we were lean...</li>
                    <li>rsync / scp / copy the new files everywhere</li>
                    <li>kill -9 every running process that looked remotely related (no graceful shutdown, obviously)</li>
                    <li>Start the new C daemon, restart Apache/Nginx/PHP-FPM, reload cron jobs, bounce the message queue workers… all at once, across every server</li>
                  </ul>
                  <li>Immediately start tailing logs on five different machines because <em>something</em> was guaranteed to be broken.</li>
                  <li>Spend the next 1–4 hours debugging why:</li>
                  <ul>
                    <li>One PHP page 500s only on server #3 (different php.ini? missing extension?) Other team's test with "no side effects"?</li>
                    <li>The C service segfaults immediately on server #1 and #3 (valgrind? lol no time)</li>
                    <li>Two servers are still running the old binary because ssh hung / timeout / firewall burp</li>
                    <li>Some shared library version mismatch appeared only after the restart</li>
                    <li>CPU spikes to 100% because we now have two copies of the same daemon running (killall didn’t catch everything)</li>
                  </ul>
                  <li>Roll back by running <em>the same batch script</em> but pointing at the previous folder (assuming someone actually remembered to keep the previous build around…) We were manual...</li>
                  <li>Repeat at 2 a.m. because daytime deploys were “too risky for the business”. Fridays were too risky for the business. Afternoons were too risky for the business.</li>
                </ol>

                <p>If you're anything like me, you would be <i>laughing your ass off</i> at those memories right now. But it wasn't funny at the time. And yes, we weren't that bad...but someone's gotta tell the story, right?</p>

                <p>Containerisation, proper CI/CD, blue-green or even just staging environments felt like science fiction back then. We were living in the stone age of deployment — and the stones were on fire.</p>

                <p>I wish I was exaggerating. We tried to automate the deployment process, but it still took a dedicated "deployment day" every two weeks because it took that long to get everything working sometimes. The entire team would be on standby in case something broke.</p>

                <p>New developer onboarding was a nightmare. "First, install these 12 dependencies in exactly this order, then modify these config files, then sacrifice a goat to the demo gods..."</p>

                <h2>The Problem Docker Actually Solves</h2>

                <p>Docker isn't about being trendy or resume-driven development. It solves a fundamental problem: <strong>environmental inconsistency</strong>.</p>

                <p>You build an app on your MacBook. It uses Python 9.9, PostgreSQL 29, Redis 18.2, and Node 76 for your build pipeline (ok ok, I exaggerated the numbers a little :D). Plus dozens of system libraries you don't even know about.</p>

                <p>Your teammate runs Windows with Python 3.14 (2016) and PostgreSQL 14 (2021). Your CI server runs Ubuntu with different package versions. Your production server is CentOS 7 that was last updated when Obama was president.</p>

                <p>Each environment has subtly different behavior. Different package versions. Different file paths. Different default configurations. Your app breaks differently on each one.</p>

                <p>I've spent entire weekends debugging issues that turned out to be "ImageMagick is compiled with different flags on production." Docker packages your app with <em>everything</em> it needs to run, exactly as you built it.</p>

                <h2>What Docker Actually Is (Without the Buzzwords)</h2>

                <p>Think of Docker like those shipping containers that revolutionized global trade.</p>

                <p>Before containers, ships carried loose cargo. Every port needed different equipment to handle different types of goods. Loading and unloading was slow, expensive, and error-prone.</p>

                <p>Shipping containers standardized everything:</p>
                <ul>
                  <li>Same container works on ships, trucks, and trains</li>
                  <li>Contents are protected and isolated</li>
                  <li>You can stack and organize them efficiently</li>
                  <li>Standard interfaces for handling them</li>
                </ul>

                <p>Docker containers do the same thing for applications:</p>
                <ul>
                  <li>Same container runs on any system with Docker</li>
                  <li>App is isolated from the host system</li>
                  <li>You can run many containers on one server</li>
                  <li>Standard way to build, ship, and run software</li>
                </ul>

                <p>That's it. No magic. No revolution. Just standardized packaging.</p>

                <h2>Containers vs Virtual Machines (And Why It Matters)</h2>

                <p>I spent years working with VMs before containers came along. VMs virtualize hardware - each VM runs a complete operating system:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`Physical Server
├── Host OS (Ubuntu)  
├── VM 1: Windows Server + SQL Server + your app
├── VM 2: Ubuntu + PostgreSQL + another app  
└── VM 3: CentOS + Redis + third app`}
                </pre>

                <p>Each VM needs its own OS, which means:</p>
                <ul>
                  <li>Gigabytes of disk space per VM</li>
                  <li>Minutes to boot up</li>
                  <li>Significant memory overhead</li>
                  <li>Complex management and patching</li>
                </ul>

                <p>Containers share the host OS kernel:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`Physical Server  
├── Host OS (Ubuntu)
├── Docker Engine
├── Container 1: your app + dependencies
├── Container 2: database + config
└── Container 3: web server + SSL certs`}
                </pre>

                <p>The result? Containers start in seconds, not minutes. Use megabytes of overhead, not gigabytes. Pack way more applications per server.</p>

                <p>I remember the first time I saw a container start in under a second. After years of waiting for VMs to boot, it felt like magic.</p>

                <h2>Your First Docker Container (The Right Way)</h2>

                <p>Let's containerize a simple Node.js app. I'll show you the approach that actually works in production, not the demo version:</p>

                <p><strong>1. Create a proper Dockerfile:</strong></p>
                
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Use specific version, not 'latest'
FROM node:18-alpine

# Create app user (don't run as root!)
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Set working directory
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
RUN npm ci --only=production

# Copy app code and set ownership
COPY --chown=nodejs:nodejs . .

# Switch to non-root user
USER nodejs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD curl -f http://localhost:3000/health || exit 1

# Start the app
CMD ["node", "server.js"]`}
                </pre>

                <p>This Dockerfile includes security best practices I wish someone had taught me earlier:</p>
                <ul>
                  <li><strong>Specific base image version:</strong> <code>node:18-alpine</code>, not <code>node:latest</code></li>
                  <li><strong>Non-root user:</strong> Containers shouldn't run as root</li>
                  <li><strong>Layer caching:</strong> Copy package.json first, then run npm install</li>
                  <li><strong>Health check:</strong> So orchestrators know if the app is actually working</li>
                </ul>

                <p><strong>2. Build the image:</strong></p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`docker build -t my-app:1.0.0 .`}
                </pre>

                <p><strong>3. Run the container:</strong></p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`docker run -d --name my-app -p 3000:3000 my-app:1.0.0`}
                </pre>

                <p>Your app now runs in a container with exactly the environment you built it for.</p>

                <h2>Docker Compose: When Your App Needs Friends</h2>

                <p>Real applications don't run alone. They need databases, caches, message queues. Managing all these containers manually is insane.</p>

                <p>Docker Compose lets you define your entire application stack in a single file:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      database:
        condition: service_healthy
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:password@database:5432/myapp
      - REDIS_URL=redis://redis:6379

  database:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user -d myapp"]
      interval: 30s
      timeout: 10s
      retries: 5

  redis:
    image: redis:6-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:`}
                </pre>

                <p>Start everything with: <code>docker-compose up</code></p>

                <p>New developer onboarding becomes: "Install Docker, clone the repo, run docker-compose up." That's it. No installation guides. No environment setup. No "it works on my machine."</p>

                <p>I wish this had existed in 2012. We would have saved <em>weeks</em> of setup time.</p>

                <h2>The Development Workflow Revolution</h2>

                <p>Docker doesn't just solve production problems. It transforms how you develop locally.</p>

                <p><strong>The old way (2010-2015):</strong></p>
                <ol>
                  <li>Install PostgreSQL locally</li>
                  <li>Install Redis locally</li>
                  <li>Install Elasticsearch locally</li>
                  <li>Configure each service</li>
                  <li>Start services manually every morning</li>
                  <li>Hope versions match production</li>
                  <li>Debug weird local environment issues</li>
                  <li>Pollute your laptop with dozens of databases and services</li>
                </ol>

                <p><strong>The Docker way (2015+):</strong></p>
                <ol>
                  <li>Run <code>docker-compose up</code></li>
                  <li>Everything starts automatically with correct versions</li>
                  <li>Identical to production environment</li>
                  <li>No local configuration drift</li>
                  <li>Clean up with <code>docker-compose down</code></li>
                </ol>

                <p>I can work on five different projects in one day, each with different database versions, and never have conflicts. Each project lives in its own containerized world.</p>

                <h2>Production Deployment Gets Boring (In a Good Way)</h2>

                <p>The best thing about Docker in production is how boring it makes deployment:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Build once
docker build -t my-app:v1.2.3 .

# Push to registry
docker push registry.company.com/my-app:v1.2.3

# Deploy anywhere
docker run -d --name production-app my-app:v1.2.3`}
                </pre>

                <p>The same image that works on your laptop works on AWS, Google Cloud, Azure, or your own servers. No translation layer. No "production-specific builds."</p>

                <p>Rolling updates become trivial:</p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`# Start new version
docker run -d --name production-app-new my-app:v1.2.4

# Update load balancer to point to new container
# Stop old version
docker stop production-app
docker rm production-app`}
                </pre>

                <p>I've done zero-downtime deployments this way hundreds of times. It just works.</p>

                <h2>When Docker Doesn't Make Sense</h2>

                <p>I'm not a Docker evangelist. There are times when it's overkill or wrong:</p>

                <p><strong>Skip Docker when:</strong></p>
                <ul>
                  <li><strong>Simple static sites:</strong> Just use a CDN</li>
                  <li><strong>Learning to program:</strong> One more layer of complexity you don't need</li>
                  <li><strong>Single-developer hobby projects:</strong> The setup overhead isn't worth it</li>
                  <li><strong>Maximum performance is critical:</strong> Containers add tiny overhead</li>
                  <li><strong>You're just following trends:</strong> Bad reason to adopt any technology</li>
                </ul>

                <p><strong>Use Docker when:</strong></p>
                <ul>
                  <li><strong>Multiple developers:</strong> Environment consistency pays off immediately</li>
                  <li><strong>Complex dependencies:</strong> Specific versions of multiple services</li>
                  <li><strong>Cloud deployment:</strong> Every cloud platform supports containers</li>
                  <li><strong>Multiple environments:</strong> Dev, staging, production need to match</li>
                  <li><strong>Scaling horizontally:</strong> Containers make this natural</li>
                </ul>

                <h2>Common Docker Gotchas (From Someone Who Hit Them All)</h2>

                <p><strong>Images get big fast:</strong> Use multi-stage builds. Add .dockerignore files. I've seen 2GB images for simple web apps.</p>

                <p><strong>Data disappears:</strong> Containers are ephemeral. Use volumes for anything you want to keep. I learned this the hard way when I lost a database.</p>

                <p><strong>Networking is different:</strong> Containers talk to each other by service name, not localhost. This confused me for months.</p>

                <p><strong>File permissions are tricky:</strong> Especially on Linux. Running as root creates files your host user can't edit.</p>

                <p><strong>Logs need special handling:</strong> Use <code>docker logs</code> or ship logs to centralized systems. Don't write to files inside containers.</p>

                <h2>The Broader Impact</h2>

                <p>Docker didn't just solve the "works on my machine" problem. It enabled the entire modern cloud ecosystem.</p>

                <p>Kubernetes exists because containers provided a standard unit of deployment. Microservices became practical because containers made service isolation cheap. CI/CD pipelines became reliable because the build artifact actually matches what runs in production.</p>

                <p>I think Docker is one of those technologies that seems obvious in retrospect but was genuinely revolutionary when it appeared. Like Git or AWS - once you experience the workflow, you can't go back.</p>

                <h2>My Docker Philosophy</h2>

                <p>After 8 years of using Docker in production, here's what I've learned:</p>

                <p><strong>Start simple.</strong> Don't try to containerize everything on day one. Pick one service and get comfortable with the workflow.</p>

                <p><strong>Security matters.</strong> Don't run as root. Use specific image versions. Scan for vulnerabilities. I've seen too many compromised containers.</p>

                <p><strong>Monitor everything.</strong> Containers fail differently than regular processes. Have proper health checks and monitoring.</p>

                <p><strong>Keep images small.</strong> Smaller images deploy faster and have fewer attack surfaces. Alpine Linux is your friend.</p>

                <p><strong>Don't put secrets in images.</strong> Use environment variables or secret management systems. Never bake credentials into your containers.</p>

                <h2>Is Docker Worth Learning in 2026?</h2>

                <p>Absolutely. Even if you never run Docker in production, understanding containers is essential for modern development.</p>

                <p>Every major cloud platform is container-first. Most CI/CD systems use containers. Even if you're using serverless functions, you're probably using containers under the hood.</p>

                <p>For us at Idunworks, Docker enables our "works everywhere" promise. Our tools run the same whether you're on a MacBook, a Windows desktop, or a Linux server in the cloud.</p>

                <p>That's the real value of Docker: predictability in an unpredictable world. And in my experience, predictability is the foundation of everything else that matters in software.</p>
              </div>

              {/* Call to Action */}
              <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Ready to containerize your application?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We help companies modernize their deployment workflows with Docker and container orchestration. 
                      No more "works on my machine" problems.
                    </p>
                    <Link href="/contact" className="btn-primary inline-block">
                      Get Container Consulting
                    </Link>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Still fighting environment inconsistencies? Docker can help.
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

export default DockerExplainedPost;