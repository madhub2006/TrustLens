export const config = {
  app: {
    name: 'TrustLens',
    version: '0.1.0',
    description: 'Production Foundation',
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    timeout: 30000,
  },
  features: {
    auth: process.env.FEATURE_AUTH === 'true',
    dashboard: process.env.FEATURE_DASHBOARD === 'true',
    mlModels: process.env.FEATURE_ML_MODELS === 'true',
  },
  env: {
    isDevelopment: process.env.NODE_ENV === 'development',
    isProduction: process.env.NODE_ENV === 'production',
    isTest: process.env.NODE_ENV === 'test',
  },
};
