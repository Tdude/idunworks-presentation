import type { NextApiRequest, NextApiResponse } from 'next';

type HealthData = {
  status: string;
  timestamp: string;
  uptime: number;
  version: string;
  environment: string;
};

type ErrorData = {
  error: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<HealthData | ErrorData>
) {
  if (req.method === 'GET') {
    const healthData: HealthData = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
    };

    res.status(200).json(healthData);
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).json({ error: 'Method not allowed' });
  }
}