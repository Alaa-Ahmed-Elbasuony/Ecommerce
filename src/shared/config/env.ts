import { z } from "zod";

const clientEnvSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SITE_NAME: z.string().min(1).optional(),
  NEXT_PUBLIC_DEFAULT_OG_IMAGE: z.string().url().optional(),
  NEXT_PUBLIC_TWITTER_HANDLE: z.string().min(1).optional(),
});

const serverEnvSchema = clientEnvSchema.extend({
  API_BASE_URL: z.string().url(),
});

export type ClientEnv = z.infer<typeof clientEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

function formatEnvError(error: z.ZodError, scope: string): string {
  const fields = error.issues.map((issue) => issue.path.join(".")).join(", ");
  return `Invalid ${scope} environment configuration: ${fields}`;
}

export function getClientEnv(): ClientEnv {
  const parsed = clientEnvSchema.safeParse({
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
    NEXT_PUBLIC_DEFAULT_OG_IMAGE: process.env.NEXT_PUBLIC_DEFAULT_OG_IMAGE,
    NEXT_PUBLIC_TWITTER_HANDLE: process.env.NEXT_PUBLIC_TWITTER_HANDLE,
  });

  if (!parsed.success) {
    throw new Error(formatEnvError(parsed.error, "client"));
  }

  return parsed.data;
}

export function getServerEnv(): ServerEnv {
  const parsed = serverEnvSchema.safeParse({
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
    NEXT_PUBLIC_DEFAULT_OG_IMAGE: process.env.NEXT_PUBLIC_DEFAULT_OG_IMAGE,
    NEXT_PUBLIC_TWITTER_HANDLE: process.env.NEXT_PUBLIC_TWITTER_HANDLE,
    API_BASE_URL: process.env.API_BASE_URL,
  });

  if (!parsed.success) {
    throw new Error(formatEnvError(parsed.error, "server"));
  }

  return parsed.data;
}
