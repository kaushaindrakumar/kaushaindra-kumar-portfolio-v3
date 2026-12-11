import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [320, 375, 768, 1024, 1440, 1920]) {
  test('responsive homepage at ' + width + 'px', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('pageerror', error => consoleErrors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text() + " " + message.location().url); });
    await page.setViewportSize({ width, height: 950 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Kaushaindra');
    await expect(page.getByRole('img', { name: /mustard jacket/ })).toBeVisible();
    const { scrollWidth, overflowing } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      overflowing: Array.from(document.querySelectorAll('body *'))
        .filter(element => element.getBoundingClientRect().right > innerWidth + 1)
        .slice(0, 10)
        .map(element => element.tagName + '.' + Array.from(element.classList).join('.')),
    }));
    expect(scrollWidth, 'Overflowing elements: ' + overflowing.join(', ')).toBeLessThanOrEqual(width);
    if (width <= 980) {
      await page.getByRole('button', { name: 'Open navigation' }).click();
      await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByText('Projects')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden();
    }
    expect(consoleErrors).toEqual([]);
    if (width === 375 || width === 1440) {
      await page.locator(':focus').evaluateAll(elements => elements.forEach(element => (element as HTMLElement).blur()));
      await page.screenshot({ path: 'reports/home-' + width + '.png', fullPage: true, animations: 'disabled' });
      await page.screenshot({ path: 'reports/viewport-' + width + '.png', animations: 'disabled' });
    }
  });
}

test('theme persistence, keyboard palette and project evidence', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Quick navigation' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('searchbox').fill('nexusqueue');
  await dialog.getByRole('searchbox').press('Enter');
  await expect(page).toHaveURL(/projects\/nexusqueue/);
  await page.getByRole('button', { name: 'Kafka', exact: true }).click();
  await expect(page.getByText(/Publication can repeat/)).toBeVisible();
  await page.getByRole('button', { name: 'Enlarge Desktop dashboard' }).click();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('dialog', { name: 'NexusQueue screenshot gallery' }).getByText(/Task detail/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Enlarge Task detail' })).toBeFocused();
});

test('project filters and grounded assistant', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Applied AI', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'DataScout.AI' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'NexusQueue' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Distributed Systems', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'NexusQueue' })).toBeVisible();
  await page.getByRole('button', { name: 'Ask Kaushaindra' }).click();
  const assistant = page.getByRole('dialog', { name: 'Ask Kaushaindra' });
  await assistant.getByRole('button', { name: 'How does NexusQueue work?' }).click();
  await expect(assistant.getByRole('log')).toContainText('transactional outbox');
  await expect(assistant.getByRole('link', { name: 'NexusQueue' })).toHaveAttribute('href', '/projects/nexusqueue/');
});

test('contact validation and unknown route', async ({ page }) => {
  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Open email draft' }).click();
  await expect(page.getByRole('textbox', { name: 'Full name' })).toBeFocused();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Test Recruiter');
  await page.getByRole('textbox', { name: 'Work email' }).fill('bad');
  expect(await page.getByRole('textbox', { name: 'Work email' }).evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBeTruthy();
  const response = await page.goto('/missing/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test('current employment matches the public pages, structured data and assistant', async ({ page }) => {
  const company = 'TechnoGlobe (SRCs Infotech)';
  const title = 'Full Stack AI Engineer';
  for (const path of ['/', '/about/', '/recruiter/']) {
    await page.goto(path);
    const job = page.locator('.timeline article').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
    await expect(job.getByText(company, { exact: true })).toBeVisible();
    await expect(job.getByText('April 2026 – Present', { exact: true })).toBeVisible();
  }

  await page.goto('/');
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}');
  expect(schema.mainEntity.jobTitle).toBe(title);
  expect(schema.mainEntity.worksFor).toEqual({ '@type': 'Organization', name: company });
  await page.getByRole('button', { name: 'Ask Kaushaindra' }).click();
  const assistant = page.getByRole('dialog', { name: 'Ask Kaushaindra' });
  await assistant.getByRole('button', { name: 'What is your work experience?' }).click();
  await expect(assistant.getByRole('log')).toContainText(title + ' at ' + company + ' (April 2026 – Present)');
});

test('unpublished resume has no link and the old PDF returns 404', async ({ page, request }) => {
  for (const path of ['/', '/recruiter/']) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: /resume/i })).toHaveCount(0);
  }
  const response = await request.get('/resume/Kaushaindra_Kumar_Resume.pdf');
  expect(response.status()).toBe(404);
});
test('education and verified credentials are consistent on mobile and in the assistant', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  for (const path of ['/', '/recruiter/']) {
    await page.goto(path);
    const degrees = page.getByRole('heading', { name: /of Technology/ });
    await expect(degrees).toHaveText(['Bachelor of Technology (B.Tech)']);
    await expect(page.getByText('Artificial Intelligence and Machine Learning', { exact: false })).toHaveCount(0);
    const links = page.getByRole('link', { name: 'View Credential' });
    await expect(links).toHaveCount(2);
    await expect(links.first()).toHaveAttribute('href', /E42Q1TX43S1J$/);
    await expect(links.last()).toHaveAttribute('href', /RW3Y58YE8776$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  }
  await page.getByRole('button', { name: 'Ask Kaushaindra' }).click();
  const assistant = page.getByRole('dialog', { name: 'Ask Kaushaindra' });
  const question = assistant.getByRole('textbox', { name: 'Your question' });
  await question.fill('What is your M.Tech specialization?');
  await question.press('Enter');
  await expect(assistant.getByRole('log')).toContainText('Bachelor of Technology (B.Tech)');
  await expect(assistant.getByRole('log')).not.toContainText('Master of Technology');
  await question.fill('What certifications do you have?');
  await question.press('Enter');
  await expect(assistant.getByRole('log')).toContainText('Howard University');
  await expect(assistant.getByRole('log')).not.toContainText('HackerRank');
});

for (const route of ['/', '/about/', '/contact/', '/recruiter/', '/projects/nexusqueue/']) {
  test('axe accessibility ' + route, async ({ page }) => {
    await page.goto(route);
    for (const theme of ['dark', 'light']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(results.violations).toEqual([]);
      if (theme === 'dark') await page.getByRole('button', { name: 'Switch to light theme' }).click();
    }
  });
}
