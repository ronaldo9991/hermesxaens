const OPTIONAL_ENV = new Set(["APP_BASE_URL"]);

export function getEnv(name: string): string | undefined {
  const value = process.env[name];
  return value && value.trim().length > 0 ? value : undefined;
}

export function requireEnv(name: string): string {
  const value = getEnv(name);

  if (!value && !OPTIONAL_ENV.has(name)) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value ?? "";
}

export function getAppBaseUrl(): string {
  return getEnv("APP_BASE_URL") ?? "http://localhost:3000";
}
