import { test, expect } from '@playwright/test';

test('desktop navigation renders all links', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const nav = page.locator('.site-header__nav-list');
  await expect(nav.locator('a', { hasText: 'Work' })).toBeVisible();
  await expect(nav.locator('a', { hasText: 'About' })).toBeVisible();
  await expect(nav.locator('a', { hasText: 'Experience' })).toBeVisible();
  await expect(nav.locator('a', { hasText: 'Contact' })).toBeVisible();
  await expect(nav.locator('a', { hasText: 'GitHub' })).toBeVisible();
});

test('mobile hamburger menu button is visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.site-header__menu-btn')).toBeVisible();
});

test('escape closes mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.locator('.site-header__menu-btn').click();
  await expect(page.locator('.mobile-menu')).toHaveClass(/is-open/);

  await page.keyboard.press('Escape');
  await expect(page.locator('.mobile-menu')).not.toHaveClass(/is-open/);
});

test('header gets scrolled style after scrolling', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 200));
  await page.waitForTimeout(200);
  await expect(page.locator('.site-header')).toHaveClass(/is-scrolled/);
});

test('back to top button scrolls to top', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 1000));
  await page.waitForTimeout(200);

  await page.locator('.site-footer__top').click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(100);
});

test('open mobile navigation is opaque and links are reachable', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');

  const toggle = page.getByRole('button', { name: 'Toggle navigation menu' });
  await toggle.click();
  const menu = page.locator('#mobile-menu');
  const work = menu.getByRole('link', { name: 'Work', exact: true });
  await expect(menu).toHaveCSS('background-color', 'rgb(11, 13, 16)');
  await expect(menu).toHaveCSS('opacity', '1');
  expect(
    await menu.evaluate((element) => element.clientHeight / window.innerHeight),
  ).toBeGreaterThan(0.75);
  await expect(work).toHaveCSS('color', 'rgb(243, 240, 232)');
  await expect(work).toBeInViewport();
  await menu.getByRole('link', { name: 'Download Resume' }).scrollIntoViewIfNeeded();
  await expect(menu.getByRole('link', { name: 'Download Resume' })).toBeInViewport();
  await work.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#work')).toBeInViewport();
});

test('mobile menu scrolling stays inside the menu and restores page scrolling', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 300));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(300);

  const toggle = page.getByRole('button', { name: 'Toggle navigation menu' });
  await toggle.click();
  const menu = page.locator('#mobile-menu');
  const bounds = (await menu.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  await page.mouse.wheel(0, 1600);
  await expect
    .poll(() =>
      menu.evaluate((element) => element.scrollHeight - element.clientHeight - element.scrollTop),
    )
    .toBeLessThan(2);
  await page.mouse.wheel(0, 900);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(300);

  await toggle.click();
  await expect(page.locator('html')).not.toHaveClass(/mobile-navigation-open/);
  await page.mouse.wheel(0, 500);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
});
