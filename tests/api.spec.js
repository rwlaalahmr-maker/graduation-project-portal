const { test, expect } = require('@playwright/test');

test('GitHub repository API responds with 200', async ({ request }) => {
  const res = await request.get('https://api.github.com/repos/rwlaalahmr-maker/graduation-project-portal');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.name).toBe('graduation-project-portal');
});
