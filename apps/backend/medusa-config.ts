import { loadEnv, defineConfig } from "@medusajs/framework/utils"

loadEnv(process.env.NODE_ENV || "development", process.cwd())

const isProduction = process.env.NODE_ENV === "production"
const redisVariables = [
  "REDIS_URL",
  "EVENTS_REDIS_URL",
  "WORKFLOW_REDIS_URL",
  "LOCKING_REDIS_URL",
  "CACHE_REDIS_URL",
] as const

if (isProduction) {
  const missingRedisVariables = redisVariables.filter(
    (name) => !process.env[name]
  )

  if (missingRedisVariables.length) {
    throw new Error(
      `Missing production Redis configuration: ${missingRedisVariables.join(", ")}`
    )
  }
}

const redisModules = process.env.REDIS_URL
  ? [
      {
        resolve: "@medusajs/medusa/event-bus-redis",
        options: {
          redisUrl: process.env.EVENTS_REDIS_URL || process.env.REDIS_URL,
          jobOptions: {
            removeOnComplete: { age: 3600, count: 1000 },
            removeOnFail: { age: 86400, count: 5000 },
          },
        },
      },
      {
        resolve: "@medusajs/medusa/workflow-engine-redis",
        options: {
          redis: {
            redisUrl: process.env.WORKFLOW_REDIS_URL || process.env.REDIS_URL,
          },
        },
      },
      {
        resolve: "@medusajs/medusa/locking",
        options: {
          providers: [
            {
              resolve: "@medusajs/medusa/locking-redis",
              id: "locking-redis",
              is_default: true,
              options: {
                redisUrl: process.env.LOCKING_REDIS_URL || process.env.REDIS_URL,
              },
            },
          ],
        },
      },
      ...(process.env.MEDUSA_FF_CACHING === "true"
        ? [
            {
              resolve: "@medusajs/medusa/caching",
              options: {
                providers: [
                  {
                    resolve: "@medusajs/caching-redis",
                    id: "caching-redis",
                    is_default: true,
                    options: {
                      redisUrl:
                        process.env.CACHE_REDIS_URL || process.env.REDIS_URL,
                      prefix: "dtc:",
                    },
                  },
                ],
              },
            },
          ]
        : []),
    ]
  : []

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    workerMode: (process.env.MEDUSA_WORKER_MODE || "shared") as
      | "shared"
      | "worker"
      | "server",
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,
    },
  },
  admin: {
    disable: process.env.DISABLE_MEDUSA_ADMIN === "true",
  },
  featureFlags: {
    caching: process.env.MEDUSA_FF_CACHING === "true",
  },
  modules: redisModules,
})
