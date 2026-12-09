import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

// Locators only: no model and no API key needed.
test('running the test stops at the step that needs a human', async ({ app, screen }) => {
  await app.open();

  await screen.getByRole('button', 'Run test').click();

  await expect(screen.getByRole('button', 'Book a 15-min call')).toBeVisible();
});
