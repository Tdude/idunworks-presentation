import React from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Clock, User, ArrowLeft, Tag } from 'lucide-react';

const FastAPIServerSetupPost: React.FC = () => {
  return (
    <Layout
      title="Setting Up a FastAPI Server That Actually Works - Idunworks Blog"
      description="Skip the tutorials that break in production. Here's how to set up FastAPI properly from day one with real-world configuration."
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
                    8 min read
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Setting Up a FastAPI Server That Actually Works
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Skip the tutorials that break in production. Here's how to set up FastAPI properly from day one.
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
                <p>Most FastAPI tutorials get you running in 5 minutes. Then you spend 5 hours figuring out why it breaks in production.</p>
                
                <p>We've deployed dozens of FastAPI servers. Here's what actually works.</p>

                <h2>The Setup That Doesn't Lie to You</h2>
                
                <p>First, forget <code>uvicorn main:app --reload</code> for anything beyond your laptop. Here's the production-ready structure:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`your-api/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── models/
│   ├── routers/
│   └── dependencies.py
├── requirements.txt
├── docker-compose.yml
└── gunicorn.conf.py`}
                </pre>

                <h2>gunicorn.conf.py - The Real MVP</h2>
                
                <p>This file is where tutorials fail you:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`bind = "0.0.0.0:8000"
workers = 4
worker_class = "uvicorn.workers.UvicornWorker"
max_requests = 1000
max_requests_jitter = 50
preload_app = True
timeout = 30
keepalive = 2`}
                </pre>

                <p><strong>Why these settings matter:</strong></p>
                <ul>
                  <li><code>max_requests</code> prevents memory leaks from killing your server</li>
                  <li><code>preload_app</code> saves memory when you scale workers</li>
                  <li><code>timeout = 30</code> because your database queries <em>will</em> sometimes be slow</li>
                </ul>

                <h2>Environment Variables That Don't Suck</h2>
                
                <p>Use Pydantic's BaseSettings. It's not optional:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str
    secret_key: str
    debug: bool = False
    
    class Config:
        env_file = ".env"`}
                </pre>

                <h2>Docker That Works</h2>
                
                <p>Multi-stage builds aren't just for show-offs:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`FROM python:3.11-slim as builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

FROM python:3.11-slim
WORKDIR /app
COPY --from=builder /root/.local /root/.local
COPY . .
CMD ["gunicorn", "app.main:app"]`}
                </pre>

                <h2>The Part Nobody Talks About</h2>
                
                <p>Health checks. Your container orchestrator needs to know if your app is actually working:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}`}
                </pre>

                <p>Add this to your Docker Compose:</p>

                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
  interval: 30s
  timeout: 10s
  retries: 3`}
                </pre>

                <h2>What We Learned the Hard Way</h2>
                
                <p>After deploying FastAPI in production for 3 years:</p>
                <ul>
                  <li><strong>CORS will bite you.</strong> Configure it early, not when your frontend team starts swearing.</li>
                  <li><strong>Database connections leak.</strong> Use connection pooling from day one.</li>
                  <li><strong>Logs matter.</strong> Structure them. Your future debugging self will thank you.</li>
                  <li><strong>Version your API.</strong> /v1/ in the URL saves relationships later.</li>
                </ul>

                <p>Skip the pain. Start with this setup.</p>
              </div>

              {/* Footer */}
              <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Found this helpful? Share it with your team.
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

export default FastAPIServerSetupPost;