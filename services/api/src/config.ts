import "dotenv/config";

export const config = {
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL ?? "",
  redisUrl: process.env.REDIS_URL ?? "",
  jwtSecret: process.env.JWT_SECRET ?? "dev-secret-change-me",
  /** Megoo Admin live chat + admin replies (`X-Admin-Token` header). */
  adminToken: process.env.MEGOO_ADMIN_TOKEN ?? "dev-admin-token",
};
