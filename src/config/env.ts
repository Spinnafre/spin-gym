import "dotenv/config";

import z from "zod";
import { fromError } from "zod-validation-error";

const envModes = ["development", "production", "test"];

const envSchema = z.object({
  DATABASE_URL: z.url(),
  CLIENT_ORIGIN: z.url(),
  PORT: z.coerce.number().positive(),
  NODE_ENV: z.enum(envModes).default("development"),
});

type IEnv = z.infer<typeof envSchema>;

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(fromError(parsedEnv.error));
  // Exit the process if validation fails during startup
  process.exit(1);
}

const env: IEnv = parsedEnv.data;

export { env, IEnv };
