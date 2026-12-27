export interface EnvironmentConfig {
  DATABASE_URL: string;
  PORT: number;
  FRONTEND_URL: string;
  NODE_ENV: string;
}

export function validateEnv(config: Record<string, unknown>): EnvironmentConfig {
  const databaseUrl = config.DATABASE_URL;
  if (typeof databaseUrl !== 'string' || databaseUrl.trim().length === 0) {
    throw new Error('DATABASE_URL environment variable is required.');
  }

  const rawPort = config.PORT ?? 3001;
  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be a valid integer between 1 and 65535.');
  }

  const frontendUrl =
    typeof config.FRONTEND_URL === 'string' && config.FRONTEND_URL.trim().length > 0
      ? config.FRONTEND_URL.trim()
      : 'http://localhost:3000';

  const nodeEnv =
    typeof config.NODE_ENV === 'string' && config.NODE_ENV.trim().length > 0
      ? config.NODE_ENV.trim()
      : 'development';

  return {
    DATABASE_URL: databaseUrl.trim(),
    PORT: port,
    FRONTEND_URL: frontendUrl,
    NODE_ENV: nodeEnv,
  };
}
