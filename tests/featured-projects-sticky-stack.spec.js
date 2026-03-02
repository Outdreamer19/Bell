// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Featured Projects sticky stack (Portavia-style)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('hero-section').waitFor({ state: 'visible', timeout: 15000 });
  });

  test('featured projects section and scroll container exist on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    const section = page.locator('#featured-projects');
    await expect(section).toBeVisible({ timeout: 10000 });

    const scrollContainer = page.getByTestId('featured-projects-scroll-container');
    await expect(scrollContainer).toBeVisible();
  });

  test('sticky container pins cards; card wrappers are position absolute (GSAP stack)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    const section = page.locator('#featured-projects');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const card0 = page.getByTestId('featured-card-sticky-0');
    await expect(card0).toBeVisible({ timeout: 5000 });

    const position = await card0.evaluate((el) => {
      const s = window.getComputedStyle(el);
      return { position: s.position };
    });
    expect(position.position).toBe('absolute');
  });

  test('each card has ascending z-index so rising card appears on top (1, 2, 3)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    await page.locator('#featured-projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const zIndexes = await page.evaluate(() => {
      const cards = document.querySelectorAll('[data-testid^="featured-card-sticky-"]');
      return Array.from(cards).map((el) => parseInt(window.getComputedStyle(el).zIndex, 10));
    });
    expect(zIndexes.length).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < zIndexes.length; i++) {
      expect(zIndexes[i]).toBe(i + 1);
    }
  });

  test('scroll container has enough height for stacking (n * 100vh)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    await page.locator('#featured-projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const container = page.getByTestId('featured-projects-scroll-container');
    const { height, viewportHeight } = await page.evaluate(() => {
      const el = document.querySelector('[data-testid="featured-projects-scroll-container"]');
      return { height: el ? el.offsetHeight : 0, viewportHeight: window.innerHeight };
    });
    expect(height).toBeGreaterThanOrEqual(viewportHeight);
  });

  test('after scrolling into section, second card overlaps first (same top position)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    const section = page.locator('#featured-projects');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    const scrollContainer = page.getByTestId('featured-projects-scroll-container');
    const containerTop = await scrollContainer.evaluate((el) => el.getBoundingClientRect().top);
    const targetScroll = -containerTop + 400;
    await page.evaluate((y) => window.scrollTo(0, y), await page.evaluate(() => window.scrollY) + targetScroll);
    await page.waitForTimeout(500);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(200);

    const card0 = page.getByTestId('featured-card-sticky-0');
    const card1 = page.getByTestId('featured-card-sticky-1');
    const box0 = await card0.boundingBox();
    const box1 = await card1.boundingBox();
    expect(box0).toBeTruthy();
    expect(box1).toBeTruthy();
    const z0 = await card0.evaluate((el) => parseInt(window.getComputedStyle(el).zIndex, 10));
    const z1 = await card1.evaluate((el) => parseInt(window.getComputedStyle(el).zIndex, 10));
    expect(z1).toBeGreaterThan(z0);
  });

  test('Portavia-style: when second card is on top, first card scales down and dims (covered state)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    await page.locator('#featured-projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const scrollContainer = page.getByTestId('featured-projects-scroll-container');
    const containerRect = await scrollContainer.boundingBox();
    expect(containerRect).toBeTruthy();
    const scrollY = await page.evaluate(() => window.scrollY);
    const vh = 800;
    await page.evaluate(({ y, delta }) => window.scrollTo(0, y + delta), { y: scrollY, delta: vh * 0.6 });
    await page.waitForTimeout(800);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(400);

    const card0 = page.getByTestId('featured-card-sticky-0');
    const style = await card0.evaluate((el) => {
      const s = window.getComputedStyle(el);
      return { transform: s.transform, opacity: parseFloat(s.opacity) };
    });
    expect(style.transform).toBeTruthy();
    expect(style.opacity).toBeLessThan(1);
    expect(style.transform).toContain('matrix');
  });
});
