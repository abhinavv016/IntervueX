/// <reference types="node" />
import "dotenv/config";
import { defineConfig } from "prisma/config";

const dbUrl = process.env.DATABASE_URL;

export default defineConfig({
  schema: "./prisma/schema.prisma",
  ...(dbUrl ? { datasource: { url: dbUrl } } : {}),
  migrations: {
    path: "./prisma/migrations",
  },
});