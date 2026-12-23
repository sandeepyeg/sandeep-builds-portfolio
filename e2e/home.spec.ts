import { test, expect } from '@playwright/test';

test('home page renders successfully', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Sandeep Johal/);
});

test('main heading is visible', async ({ page }) => {
  await page.goto('/');
  const heading = page.locator('h1');
  await expect(heading).toBeVisible();
  await expect(heading).toContainText('SANDEEP');
  await expect(heading).toContainText('JOHAL');
});

test('navigation links reach correct sections', async ({ page }) => {
  await page.goto('/');
  const menuButton = page.locator('.site-header__menu-btn');
  if (await menuButton.isVisible()) {
    await menuButton.click();
    await page.locator('.mobile-menu').getByRole('link', { name: 'Work', exact: true }).click();
  } else {
    await page
      .locator('.site-header__nav-list')
      .getByRole('link', { name: 'Work', exact: true })
      .click();
  }
  await expect(page.locator('#work')).toBeInViewport();
});

test('mobile navigation opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.locator('.site-header__menu-btn').click();
  const menu = page.locator('.mobile-menu');
  await expect(menu).toHaveClass(/is-open/);

  await page.locator('.mobile-menu__link').first().click();
  await expect(menu).not.toHaveClass(/is-open/);
});

test('enterprise payments case study route works', async ({ page }) => {
  await page.goto('/work/enterprise-payments');
  await expect(page).toHaveTitle(/Enterprise Payments Integration Platform/);
  await expect(page.locator('h1')).toContainText('Enterprise Payments Integration Platform');
});

test('email link uses correct address', async ({ page }) => {
  await page.goto('/');
  const emailLink = page.locator('a[href="mailto:johalsandeepg@gmail.com"]').first();
  await expect(emailLink).toBeAttached();
});

test('LinkedIn link is correct', async ({ page }) => {
  await page.goto('/');
  const linkedin = page.locator('a[href="https://linkedin.com/in/johalsandeep"]').first();
  await expect(linkedin).toBeAttached();
});

test('GitHub link is correct', async ({ page }) => {
  await page.goto('/');
  const github = page.locator('a[href*="github.com/sandeepyeg"]').first();
  await expect(github).toBeAttached();
});

test('YEG Neighbourhood Lens is featured first with demo and source actions', async ({ page }) => {
  await page.goto('/');
  const firstProject = page.locator('#projects .pp-card').first();

  await expect(firstProject.locator('.pp-card__title')).toContainText('YEG Neighbourhood Lens');
  await expect(firstProject.locator('.pp-card__actions a', { hasText: 'Demo' })).toHaveAttribute(
    'href',
    'https://yeglens.sandeepbuilds.com',
  );
  await expect(
    firstProject.locator('.pp-card__actions a', { hasText: 'Source Code' }),
  ).toHaveAttribute('href', 'https://github.com/sandeepyeg/YEG-neighbourhood-lens');

  await firstProject.locator('button', { hasText: 'View Details' }).click();

  const modal = page.locator('.project-modal');
  await expect(modal.locator('#project-modal-title')).toContainText('YEG Neighbourhood Lens');
  await expect(modal.locator('.project-stat')).toHaveCount(4);
  await expect(modal.locator('a', { hasText: 'Demo' })).toHaveAttribute(
    'href',
    'https://yeglens.sandeepbuilds.com',
  );
  await expect(modal.locator('a', { hasText: 'Source Code' })).toHaveAttribute(
    'href',
    'https://github.com/sandeepyeg/YEG-neighbourhood-lens',
  );
});

test('private project cards omit source links', async ({ page }) => {
  await page.goto('/');
  for (const title of ['CaseWing', 'Express Appraisals AI', 'CorePlatform']) {
    const card = page
      .locator('#projects .pp-card')
      .filter({ has: page.getByText(title, { exact: true }) });
    await expect(card).toHaveCount(1);
    await expect(card.getByRole('link', { name: 'Source Code' })).toHaveCount(0);
  }
});

test('Worklog replaces Project Jupiter and opens a dialog with its source link', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const cards = page.locator('#projects .pp-card');
  await expect(cards).toHaveCount(12);
  await expect(
    cards.filter({ has: page.getByText('Project Jupiter', { exact: true }) }),
  ).toHaveCount(0);

  const worklog = cards.filter({
    has: page.getByRole('heading', { name: 'Worklog', exact: true }),
  });
  await expect(worklog).toHaveCount(1);
  await expect(worklog.getByRole('link', { name: 'View Worklog source code' })).toHaveAttribute(
    'href',
    'https://github.com/sandeepyeg/worklog-public',
  );
  await expect(
    worklog.locator('.pp-card__actions').getByRole('link', { name: 'Open Worklog demo' }),
  ).toHaveAttribute('href', 'https://worklog.sandeepbuilds.com/showcase/');

  await worklog.getByRole('button', { name: 'View Details' }).click();
  const dialog = page.getByRole('dialog', { name: 'Worklog', exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Source Code' })).toHaveAttribute(
    'href',
    'https://github.com/sandeepyeg/worklog-public',
  );
  await expect(dialog.getByRole('link', { name: 'Demo' }).first()).toHaveAttribute(
    'href',
    'https://worklog.sandeepbuilds.com/showcase/',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('CaseWing shows pilot status and Agent Supervisor keeps its demo link', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#projects .pp-card');

  const casewing = cards.filter({
    has: page.getByRole('heading', { name: 'CaseWing', exact: true }),
  });
  await expect(casewing.locator('.pp-card__highlight')).toHaveText(
    'Private pilot · Active testing',
  );

  const supervisor = cards.filter({
    has: page.getByRole('heading', { name: 'Agent Supervisor', exact: true }),
  });
  await expect(supervisor.locator('.pp-card__highlight')).toContainText('Public source');
  await expect(supervisor.locator('.pp-card__actions a', { hasText: 'Demo' })).toHaveAttribute(
    'href',
    'https://supervisor.sandeepbuilds.com',
  );
  await expect(
    supervisor.locator('.pp-card__actions a', { hasText: 'Source Code' }),
  ).toHaveAttribute('href', 'https://github.com/sandeepyeg/jules-supervisor');
});

test('Copy Email confirms success without shifting the page, then clears the message', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Copy Email' });
  const status = page.locator('#contact [role="status"]');
  const initialHeight = await status.evaluate((element) => element.offsetHeight);
  await button.click();
  await expect(status).toHaveText('Email address copied.');
  expect(await status.evaluate((element) => element.offsetHeight)).toBe(initialHeight);
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('johalsandeepg@gmail.com');
  await expect(status).toBeEmpty({ timeout: 6500 });
  expect(await status.evaluate((element) => element.offsetHeight)).toBe(initialHeight);
});

test('keyboard navigation reaches primary actions', async ({ page }) => {
  await page.goto('/');
  await page.locator('.skip-link').press('Enter');
  await expect(page.locator('#main')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('.hero__actions .btn').first()).toBeFocused();
});

test('no horizontal overflow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
});

test('project case studies have readable architecture and a complete workflow', async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const cards = page.locator('#projects .pp-card');
  await expect(cards).toHaveCount(12);
  for (const card of await cards.all()) {
    const title = await card.getByRole('heading').innerText();
    const open = card.getByRole('button', { name: 'View Details' });
    await open.click();
    const reader = page.getByRole('dialog', { name: title, exact: true });
    await expect(reader.getByRole('heading', { name: 'System architecture' })).toBeVisible();
    expect(
      await reader.getByRole('list', { name: 'Workflow steps' }).locator('li').count(),
    ).toBeGreaterThan(3);
    await reader.getByRole('region', { name: 'Project case study' }).focus();
    await page.keyboard.press('PageDown');
    await expect
      .poll(() => reader.getByRole('region').evaluate((element) => element.scrollTop))
      .toBeGreaterThan(0);
    await page.keyboard.press('Escape');
    await expect(reader).toHaveCount(0);
  }
});

test('blog articles are numbered in display order and open with their full text', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#blog .blog-card__number')).toHaveText(
    Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0')),
  );
  const titles = [
    'Designing Tenant-Safe RAG with Verifiable Citations',
    'Evaluating Coding Agents with Replayable Scenarios',
    'Keeping Civic Dashboards Useful When Data Feeds Fail',
  ];
  for (const title of titles) {
    const card = page
      .locator('.blog-card')
      .filter({ has: page.getByRole('heading', { name: title }) });
    const number = await card.locator('.blog-card__number').innerText();
    await card.getByRole('button', { name: 'View Details' }).click();
    const reader = page.getByRole('dialog', { name: title });
    await expect(reader.locator('.blog-modal__content p')).toHaveCount(5);
    await expect(reader.locator('.blog-modal__footer p')).toContainText(number + ' ·');
    await page.keyboard.press('Escape');
    await expect(reader).toHaveCount(0);
  }
});
