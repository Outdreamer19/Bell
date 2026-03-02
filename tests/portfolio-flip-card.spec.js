// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Portfolio hero flip card', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for Vue/Inertia to hydrate and render Portfolio (hero section is in the DOM after mount)
    await page.getByTestId('hero-section').waitFor({ state: 'visible', timeout: 15000 });
  });

  test('hero section and flip card are visible on load', async ({ page }) => {
    await expect(page.getByTestId('hero-section')).toBeVisible();
    await expect(page.getByTestId('hero-flip-card')).toBeVisible();
  });

  test('card landing zone exists in services section', async ({ page }) => {
    await expect(page.getByTestId('services-section')).toBeVisible();
    await expect(page.getByTestId('card-landing-zone')).toBeVisible();
  });

  test('scrolling past hero moves card toward landing zone and flips', async ({ page }) => {
    const heroCard = page.getByTestId('hero-flip-card');
    await expect(heroCard).toBeVisible({ timeout: 5000 });

    // Get initial position (should be roughly centered in viewport)
    const viewport = page.viewportSize();
    const boxBefore = await heroCard.boundingBox();
    expect(boxBefore).toBeTruthy();

    // Scroll down through the hero to trigger flip and move
    await page.evaluate(() => {
      const section = document.querySelector('[data-testid="hero-section"]');
      if (section) {
        const h = section.offsetHeight;
        window.scrollTo(0, h * 0.6);
      }
    });
    await page.waitForTimeout(400);

    // Card should still be visible (fixed card) and have moved down
    await expect(heroCard).toBeVisible();
    const boxMid = await heroCard.boundingBox();
    expect(boxMid).toBeTruthy();
    expect(boxMid.y).toBeGreaterThan(boxBefore.y);
  });

  test('card stays on the right when scrolling through services toward about me', async ({ page }) => {
    const viewportWidth = 1280;
    const viewportHeight = 700;
    await page.setViewportSize({ width: viewportWidth, height: viewportHeight });
    await page.waitForTimeout(200);

    const fixedCard = page.getByTestId('hero-flip-card');
    await expect(fixedCard).toBeVisible({ timeout: 5000 });

    const halfWidth = viewportWidth / 2;

    // Scroll partway so card has moved to services (right side)
    await page.evaluate(() => {
      const hero = document.querySelector('[data-testid="hero-section"]');
      if (hero) window.scrollTo(0, hero.offsetHeight * 0.8);
    });
    await page.waitForTimeout(300);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(100);

    let box = await fixedCard.boundingBox();
    expect(box).toBeTruthy();
    const cardCenterX = box.x + box.width / 2;
    expect(cardCenterX).toBeGreaterThan(halfWidth);

    // Scroll so about me section is in view (card should still be on the right)
    await page.evaluate(() => {
      const aboutMe = document.getElementById('about-me');
      if (aboutMe) {
        const top = aboutMe.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, top + 200);
      }
    });
    await page.waitForTimeout(400);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(200);

    if (await fixedCard.isVisible()) {
      box = await fixedCard.boundingBox();
      expect(box).toBeTruthy();
      expect(box.x + box.width / 2).toBeGreaterThan(halfWidth);
    }
  });

  test('card is on the right when about me section is in view (fixed or static)', async ({ page }) => {
    const viewportWidth = 1280;
    const viewportHeight = 700;
    await page.setViewportSize({ width: viewportWidth, height: viewportHeight });
    await page.waitForTimeout(200);

    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      const aboutMe = document.getElementById('about-me');
      if (aboutMe) {
        const top = aboutMe.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, top + 400);
      }
    });
    await page.waitForTimeout(500);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(300);

    const halfWidth = viewportWidth / 2;
    const fixedCard = page.getByTestId('hero-flip-card');
    const staticCard = page.getByTestId('about-me-static-card');

    const fixedVisible = await fixedCard.isVisible();
    const staticVisible = await staticCard.isVisible();
    expect(fixedVisible || staticVisible).toBe(true);

    if (fixedVisible) {
      const box = await fixedCard.boundingBox();
      expect(box).toBeTruthy();
      expect(box.x + box.width / 2).toBeGreaterThan(halfWidth);
    }
    if (staticVisible) {
      const box = await staticCard.boundingBox();
      expect(box).toBeTruthy();
      expect(box.x + box.width / 2).toBeGreaterThan(halfWidth);
    }
  });

  test('fixed card is hidden when scrolled to the bottom', async ({ page }) => {
    await expect(page.getByTestId('hero-flip-card')).toBeVisible({ timeout: 5000 });

    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      const h = Math.max(
        document.documentElement.scrollHeight,
        document.body?.scrollHeight ?? 0
      );
      window.scrollTo(0, h - 10);
    });
    await page.waitForTimeout(400);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(300);

    await expect(page.getByTestId('hero-flip-card')).toBeHidden({ timeout: 5000 });
  });

  test('about me landing zone is on the right side of the viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 700 });
    await page.waitForTimeout(200);
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      const aboutMe = document.getElementById('about-me');
      if (aboutMe) {
        const top = aboutMe.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, top + 300);
      }
    });
    await page.waitForTimeout(400);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(200);

    const landingZone = page.getByTestId('about-me-card-landing-zone');
    await expect(landingZone).toBeVisible();
    const zoneBox = await landingZone.boundingBox();
    expect(zoneBox).toBeTruthy();
    expect(zoneBox.x + zoneBox.width / 2).toBeGreaterThan(1280 / 2);
  });
});
