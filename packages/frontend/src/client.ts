import { treaty } from '@elysiajs/eden';

import type { App } from '@app/backend/app';

export const client = treaty<App>('localhost:3000');