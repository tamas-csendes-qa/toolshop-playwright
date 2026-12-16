import { test as setup, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const authFile = 'playwright/.auth/customer.json';

setup('authenticate as customer via API', async ({ request }) => {
  const response = await request.post(`${process.env.API_URL}/users/login`, {
    data: {
      email: process.env.CUSTOMER_EMAIL,
      password: process.env.CUSTOMER_PASSWORD,
    },
  });
  expect(response.ok()).toBe(true);

  const { access_token } = await response.json();
  expect(access_token).toBeTruthy();

  const storageState = {
    cookies: [],
    origins: [
      {
        origin: process.env.BASE_URL!,
        localStorage: [{ name: 'auth-token', value: access_token }],
      },
    ],
  };

  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  fs.writeFileSync(authFile, JSON.stringify(storageState, null, 2));
});
