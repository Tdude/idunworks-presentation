import React from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Clock, User, ArrowLeft, AlertTriangle } from 'lucide-react';

const NodeDeploymentPost: React.FC = () => {
  return (
    <Layout
      title="Node Server Deployment: Beyond npm start - Idunworks Blog"
      description="Your Express app works on localhost. Here's how to make it work everywhere else without the midnight panic calls, from someone who's been woken up too many times."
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
                  Node Server Deployment: Beyond npm start
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Your Express app works on localhost. Here's how to make it work everywhere else without the midnight panic calls, from someone who's been woken up too many times.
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
                <p>Let me tell you about the worst 3 AM wake-up call of my career.</p>

                <p>It's 2018. I'm working for a startup that just launched their Node.js API. Everything looks perfect in development. The demos work flawlessly. We deploy with confidence using <code>npm start</code> on our production server.</p>

                <p>Two weeks later, my phone explodes at 3:17 AM. The server crashed. Again. This is the fourth time this month. The CEO is furious. Customers are complaining. I'm debugging memory leaks in my pajamas.</p>

                <p>Every Node tutorial ends with <code>npm start</code>. That's where your real problems begin.</p>

                <h2>The Brutal Reality of Production Node</h2>

                <p>Node.js is fantastic for development. It's fast to iterate, easy to debug, and the feedback loop is immediate. But production Node.js is a different beast entirely.</p>

                <p>The problems that don't show up on localhost:</p>

                <ul>
                  <li><strong>Memory leaks</strong> that only appear after hours of uptime</li>
                  <li><strong>Single-threaded bottlenecks</strong> under real load</li>
                  <li><strong>Unhandled rejections</strong> that crash the entire process</li>
                  <li><strong>File descriptor limits</strong> that nobody mentions in tutorials</li>
                  <li><strong>Process management</strong> when things inevitably go wrong</li>
                </ul>

                <p>I learned all of these the hard way, one 3 AM call at a time.</p>

                <h2>PM2: The Process Manager That Actually Manages</h2>

                <p>After my fourth middle-of-the-night debugging session, I discovered PM2. It's not sexy, but it's the difference between sleeping through the night and being the human equivalent of a pager.</p>

                <p>Forget nodemon in production. PM2 is what you actually want:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`npm install -g pm2
pm2 start app.js --name "my-api"
pm2 startup  # Creates startup scripts
pm2 save     # Saves current process list`}
                </pre>

                <p>But here's what separates junior developers from senior ones: the <code>ecosystem.config.js</code> file. This is where you configure PM2 properly:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`module.exports = {
  apps: [{
    name: 'my-api',
    script: './app.js',
    instances: 'max',              // One per CPU core
    exec_mode: 'cluster',          // Enable clustering
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,                    // Timestamp logs
    max_restarts: 10,              # Don't restart infinitely
    min_uptime: '10s',            # Must stay up 10s to count as stable
    max_memory_restart: '1G'      # Restart if memory usage exceeds 1GB
  }]
}`}
                </pre>

                <p>Start with: <code>pm2 start ecosystem.config.js</code></p>

                <p>I wish someone had shown me this configuration on day one. It would have saved me weeks of debugging and countless sleepless nights.</p>

                <h2>Clustering: Free Performance (With Gotchas)</h2>

                <p>Node.js is single-threaded. That's both its strength and its weakness. Great for I/O-heavy workloads, terrible for CPU-intensive tasks.</p>

                <p>But your server probably has multiple cores. PM2's cluster mode spawns one Node process per CPU core, with automatic load balancing between them.</p>

                <p><code>instances: 'max'</code> uses all available cores. For most applications, this is what you want.</p>

                <p><strong>The clustering gotcha nobody warns you about:</strong> Shared state breaks everything.</p>

                <p>I spent two days debugging why user sessions kept disappearing randomly. Turns out, I was storing session data in memory. Each clustered process has its own memory space. User logs into worker process #1, next request goes to worker process #2, session doesn't exist.</p>

                <p>Use Redis for sessions. Use databases for state. Memory is local to each worker process.</p>

                <h2>Environment Variables: The Right Way</h2>

                <p>Most developers handle environment variables wrong. They create an <code>.env</code> file, load it with dotenv, and call it a day.</p>

                <p>Here's the issue: <code>.env</code> files are meant for development, not production. In production, your environment variables should come from your deployment system.</p>

                <p>Create separate env files:</p>
                
                <p><strong>.env.development:</strong></p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://localhost:5432/myapp_dev
REDIS_URL=redis://localhost:6379
JWT_SECRET=dev-secret-not-secure`}
                </pre>

                <p><strong>.env.production (never commit this):</strong></p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://prod-db.amazonaws.com:5432/myapp
REDIS_URL=redis://prod-cache.amazonaws.com:6379
JWT_SECRET=actually-secure-random-string`}
                </pre>

                <p>Load them conditionally:</p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`// Only load .env files in development
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config({ 
    path: \`.env.\${process.env.NODE_ENV || 'development'}\`
  })
}`}
                </pre>

                <p>In production, set environment variables in your deployment system (PM2, Docker, Kubernetes, etc.). Don't rely on files that can be lost or compromised.</p>

                <h2>Health Checks: Your Early Warning System</h2>

                <p>Every production server needs health endpoints. Not just "is the process running" but "is the application actually working."</p>

                <p>I've seen too many servers where the process was running but the app was completely broken. Database connections timed out, Redis was unreachable, external APIs were down. The server looked fine from the outside.</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + 'MB'
    },
    version: process.env.APP_VERSION || 'unknown'
  })
})`}
                </pre>

                <p>But basic health checks aren't enough. You need readiness checks that verify your dependencies:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`app.get('/readiness', async (req, res) => {
  const checks = []
  
  try {
    // Check database connection
    await db.raw('SELECT 1')
    checks.push({ service: 'database', status: 'healthy' })
  } catch (error) {
    checks.push({ service: 'database', status: 'unhealthy', error: error.message })
  }
  
  try {
    // Check Redis connection
    await redis.ping()
    checks.push({ service: 'redis', status: 'healthy' })
  } catch (error) {
    checks.push({ service: 'redis', status: 'unhealthy', error: error.message })
  }
  
  const allHealthy = checks.every(check => check.status === 'healthy')
  const statusCode = allHealthy ? 200 : 503
  
  res.status(statusCode).json({
    status: allHealthy ? 'ready' : 'not ready',
    checks
  })
})`}
                </pre>

                <p>Your load balancer should hit the readiness endpoint. If a server instance can't reach its dependencies, traffic should be routed away from it automatically.</p>

                <h2>Logging: Your Future Self Will Thank You</h2>

                <p><code>console.log</code> is not logging. It's debugging. In production, you need structured logging that you can search, filter, and alert on.</p>

                <p>Use a real logging library. I prefer Winston, but Pino is faster if performance matters:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`const winston = require('winston')

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { 
    service: 'my-api',
    version: process.env.APP_VERSION 
  },
  transports: [
    new winston.transports.File({ 
      filename: 'logs/error.log', 
      level: 'error' 
    }),
    new winston.transports.File({ 
      filename: 'logs/combined.log' 
    })
  ]
})

// In development, also log to console with pretty colors
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    )
  }))
}`}
                </pre>

                <p>Log the right things:</p>
                <ul>
                  <li><strong>Errors with full stack traces</strong> - You'll need them for debugging</li>
                  <li><strong>Request/response info</strong> - But not sensitive data</li>
                  <li><strong>Performance metrics</strong> - Response times, database query times</li>
                  <li><strong>Business events</strong> - User registrations, purchases, important actions</li>
                </ul>

                <p>Don't log everything. I've seen systems that logged so much they couldn't find actual problems in the noise.</p>

                <h2>Memory Leaks: The Silent Application Killer</h2>

                <p>Node applications don't usually die from traffic spikes. They die from memory leaks.</p>

                <p>JavaScript has garbage collection, but it's not magic. If you keep references to objects you don't need, they never get collected. Over time, memory usage grows until the process crashes.</p>

                <p>The most common causes I've seen:</p>

                <p><strong>Event listeners that never get removed:</strong></p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`// Bad - creates a new listener on every request
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id)
  user.on('update', handleUserUpdate)  // Never removed!
  res.json(user)
})`}
                </pre>

                <p><strong>Timers that keep running:</strong></p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`// Bad - interval keeps running even after request ends
app.get('/status', (req, res) => {
  const interval = setInterval(() => {
    checkStatus()  // Runs forever!
  }, 1000)
  res.json({ status: 'ok' })
})`}
                </pre>

                <p><strong>Closures that capture large objects:</strong></p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`// Bad - callback captures entire request object
app.post('/upload', (req, res) => {
  const largeFile = req.file  // Could be gigabytes
  
  processLater(() => {
    // This closure keeps largeFile in memory forever
    console.log('Processing complete')
  })
  
  res.json({ status: 'uploaded' })
})`}
                </pre>

                <p>Monitor memory usage in your health endpoint and set up alerts. I use PM2's <code>max_memory_restart</code> as a circuit breaker - if memory usage exceeds a threshold, restart the process.</p>

                <h2>The Docker Way (When You're Ready)</h2>

                <p>If you're containerizing your Node app (and you probably should), here's a production-ready Dockerfile:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`FROM node:18-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine

RUN addgroup -g 1001 -S nodejs && \\
    adduser -S nodejs -u 1001

WORKDIR /app

# Copy built dependencies from builder stage  
COPY --from=builder /app/node_modules ./node_modules
COPY --chown=nodejs:nodejs . .

USER nodejs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD curl -f http://localhost:3000/health || exit 1

CMD ["node", "server.js"]`}
                </pre>

                <p>Multi-stage builds keep your final image small. Running as a non-root user prevents privilege escalation attacks. Health checks ensure the container orchestrator knows when your app is actually working.</p>

                <h2>What Breaks in Production (A War Story Collection)</h2>

                <p>After 8 years of running Node.js in production, here are the issues that will bite you:</p>

                <p><strong>File uploads fill up disk space.</strong> Always set size limits with multer or similar middleware. I've seen servers crash because someone uploaded a 10GB video file.</p>

                <p><strong>Database connections timeout.</strong> Use connection pooling (with Knex.js or similar) and implement retry logic. Databases go down. Networks have hiccups. Your app should handle this gracefully.</p>

                <p><strong>CORS breaks your frontend randomly.</strong> Configure CORS properly from day one. Don't use <code>origin: '*'</code> in production. Be specific about allowed origins.</p>

                <p><strong>SSL certificates expire.</strong> Use Let's Encrypt with automatic renewal. Set up monitoring to alert you before certificates expire.</p>

                <p><strong>Dependencies have security vulnerabilities.</strong> Run <code>npm audit</code> regularly. Use tools like Snyk to monitor your dependencies. I've seen companies get breached through outdated npm packages.</p>

                <p><strong>Time zones will ruin your day.</strong> Always store times in UTC. Always. Display local times in the frontend, but store UTC in the database.</p>

                <p><strong>JSON parsing can crash your server.</strong> If you accept JSON from users, validate it. Malformed JSON throws exceptions that can crash your entire process.</p>

                <h2>Monitoring That Actually Matters</h2>

                <p>Don't just monitor that your process is running. Monitor that your application is healthy:</p>

                <ul>
                  <li><strong>Response times:</strong> 95th percentile, not just averages</li>
                  <li><strong>Error rates:</strong> Both HTTP errors and application exceptions</li>
                  <li><strong>Memory usage:</strong> Growing memory usage indicates leaks</li>
                  <li><strong>CPU usage:</strong> Consistent high CPU indicates performance problems</li>
                  <li><strong>Active connections:</strong> To databases, Redis, external APIs</li>
                  <li><strong>Queue lengths:</strong> If you're using job queues</li>
                </ul>

                <p>I use a combination of PM2's built-in monitoring, custom health endpoints, and external services like New Relic or DataDog for deep application monitoring.</p>

                <h2>The Deployment Pipeline</h2>

                <p>Here's a production deployment workflow that has served me well:</p>

                <ol>
                  <li><strong>Code pushed to git</strong> triggers CI pipeline</li>
                  <li><strong>Tests run</strong> in container identical to production</li>
                  <li><strong>Build artifacts</strong> created (Docker images or zip files)</li>
                  <li><strong>Deploy to staging</strong> environment for final testing</li>
                  <li><strong>Blue-green deployment</strong> to production with automatic rollback</li>
                  <li><strong>Health checks verify</strong> new deployment is working</li>
                  <li><strong>Old version shut down</strong> after successful deployment</li>
                </ol>

                <p>Never deploy directly to production. Always have a staging environment that matches production exactly. I've prevented countless production issues by catching problems in staging first.</p>

                <h2>My Node.js Production Philosophy</h2>

                <p>After years of 3 AM phone calls and production firefights, here's what I believe:</p>

                <p><strong>Embrace the restart.</strong> Node processes will crash. Design your system to handle restarts gracefully. Use PM2 or similar process managers. Don't try to prevent all crashes - handle them elegantly.</p>

                <p><strong>State belongs in databases.</strong> Don't store important state in memory. Use Redis for sessions, databases for business data. Memory is temporary.</p>

                <p><strong>Monitor everything.</strong> You can't fix what you can't see. Instrument your applications thoroughly. Alert on trends, not just absolute values.</p>

                <p><strong>Test the failure cases.</strong> Kill your database mid-request. Fill up your disk. Overload your server with traffic. See how your application behaves under stress.</p>

                <p><strong>Keep it simple.</strong> Complex deployment procedures fail in complex ways. Automate everything, but keep the automation simple and testable.</p>

                <h2>Was It Worth It?</h2>

                <p>Despite all the production war stories, I still love Node.js. The development experience is fantastic. The ecosystem is rich. Performance is excellent for most use cases.</p>

                <p>But I wish someone had taught me production best practices earlier. Too many Node.js tutorials focus on getting started quickly and never cover what happens when real users start hitting your application.</p>

                <p>The difference between a Node.js app that works on localhost and one that runs reliably in production is enormous. Don't learn this the hard way like I did.</p>

                <p>Your future self (and your sleep schedule) will thank you for doing it right from the beginning.</p>
              </div>

              {/* Call to Action */}
              <div className="mt-12 p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Tired of 3 AM production emergencies?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We help companies build Node.js applications that actually stay running. 
                      Proper process management, monitoring, and deployment pipelines that let you sleep at night.
                    </p>
                    <Link href="/contact" className="btn-primary inline-block">
                      Build Bulletproof Node Apps
                    </Link>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Been woken up by crashed Node servers? Share your horror stories.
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

export default NodeDeploymentPost;