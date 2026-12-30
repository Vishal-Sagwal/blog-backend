import { defineConfig } from "vitest/config";
export default defineConfig({ test: { env: { NODE_ENV: "production", JWT_SECRET: "test-secret-that-is-at-least-32-characters", DATABASE_URL: "postgres://u:p@localhost:5432/test", CORS_ORIGIN: "http://localhost" } } });
