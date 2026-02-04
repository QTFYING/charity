import { treaty } from "@elysiajs/eden";

import type { App } from "@app/backend/app";

export const client = treaty<App>(
  import.meta.env.VITE_API_URL || "localhost:3000",
);
