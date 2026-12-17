import { test, expect, Page, Locator } from '@playwright/test';

// Public practice site (Toolshop v5.0). Guest user only, no credentials needed.
const BASE_URL = 'https://practicesoftwaretesting.com';
const API_URL = 'https://api.practicesoftwaretesting.com';

// In-stock products used as cart test data (looked up by name, IDs can change on DB reset).
const PRODUCT_A = 'Combination Pliers';
const PRODUCT_B = 'Pliers';
const HAND_TOOLS_SUBCATEGORIES = ['Hand Tools', 'Hammer', 'Hand Saw', 'Wrench', 'Screwdriver', 'Pliers', 'Chisels', 'Measures'];

const sel = {
  searchQuery: '[data-test="search-query"]',
  searchSubmit: '[data-test="search-submit"]',
  noResults: '[data-test="no-results"]',
  productName: '[data-test="product-name"]',
  productPrice: '[data-test="product-price"]',
  unitPrice: '[data-test="unit-price"]',
  description: '[data-test="product-description"]',
  quantity: '[data-test="quantity"]',
  increase: '[data-test="increase-quantity"]',
  decrease: '[data-test="decrease-quantity"]',
  addToCart: '[data-test="add-to-cart"]',
  cartQuantity: '[data-test="cart-quantity"]',
  // cart (/checkout)
  cartLineQty: '[data-test="product-quantity"]',
  cartLinePrice: '[data-test="product-price"]',
  cartLineTotal: '[data-test="line-price"]',
  cartTotal: '[data-test="cart-total"]',
  proceed1: '[data-test="proceed-1"]',
};

const money = (s: string) => Number(s.replace(/[^0-9.\-]/g, ''));
const round2 = (n: number) => Math.round(n * 100) / 100;

async function openHome(page: Page) {
  await page.goto(BASE_URL);
  await expect(page.locator(sel.productName).first()).toBeVisible();
}

async function search(page: Page, term: string) {
  await page.locator(sel.searchQuery).fill(term);
  const resp = page.waitForResponse((r) => r.url().includes('/products/search'));
  await page.locator(sel.searchSubmit).click();
  await resp;
}

async function openProductByName(page: Page, name: string) {
  await openHome(page);
  await search(page, name);
  await page.locator('a.card', { has: page.getByRole('heading', { name, exact: true }) }).first().click();
  await expect(page.locator(sel.productName)).toHaveText(name);
}

async function addToCart(page: Page, expectedCounter: string) {
  await page.locator(sel.addToCart).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Product added to shopping cart' }).first()).toBeVisible();
  await expect(page.locator(sel.cartQuantity)).toHaveText(expectedCounter);
}

async function openCart(page: Page) {
  await page.goto(`${BASE_URL}/checkout`);
  await expect(page.locator(sel.cartTotal)).toBeVisible();
}

async function texts(loc: Locator) {
  return (await loc.allInnerTexts()).map((t) => t.trim());
}

test.describe('Search', () => {
  test.beforeEach(async ({ page }) => {
    await openHome(page);
  });

  test('TC-SEARCH-002 Verify search by partial product name returns only matching products', async ({ page }) => {
    await search(page, 'plier');
    await expect(page.locator(sel.productName).first()).toBeVisible();
    const names = await texts(page.locator(sel.productName));
    expect(names.length).toBeGreaterThan(0);
    for (const n of names) expect(n.toLowerCase(), `"${n}" should contain "plier"`).toContain('plier');
  });

  test('TC-SEARCH-003 Verify search with no matches shows no-results message', async ({ page }) => {
    await search(page, 'zzqqxx123');
    await expect(page.locator(sel.noResults)).toBeVisible();
    await expect(page.locator(sel.noResults)).toHaveText(/no products found/i);
    await expect(page.locator(sel.productName)).toHaveCount(0);
  });
});

test.describe('Filter', () => {
  test.beforeEach(async ({ page }) => {
    await openHome(page);
  });

  test('TC-FILTER-001 Verify price range slider shows only products within selected range', async ({ page }) => {
    const minHandle = page.getByRole('slider', { name: 'ngx-slider', exact: true });
    const maxHandle = page.getByRole('slider', { name: 'ngx-slider-max' });

    // 1. max handle to upper limit (200)
    await maxHandle.focus();
    await maxHandle.press('End');
    await expect(maxHandle).toHaveAttribute('aria-valuenow', '200');

    // 2. min handle to 100 (keyboard, step 1)
    await minHandle.focus();
    for (let i = 0; i < 200; i++) {
      if ((await minHandle.getAttribute('aria-valuenow')) === '100') break;
      await minHandle.press('ArrowRight');
    }
    await expect(minHandle).toHaveAttribute('aria-valuenow', '100');

    // 3. read prices: all shown products must be within 100..200 (inclusive)
    await expect
      .poll(async () => {
        const prices = (await texts(page.locator(sel.productPrice))).map(money);
        return prices.length > 0 && prices.every((p) => p >= 100 && p <= 200);
      }, { timeout: 15_000 })
      .toBe(true);
    const prices = (await texts(page.locator(sel.productPrice))).map(money);
    for (const p of prices) {
      expect(p).toBeGreaterThanOrEqual(100);
      expect(p).toBeLessThanOrEqual(200);
    }
  });

  test('TC-FILTER-002 Verify category filter combined with search narrows results (AND)', async ({ page, request }) => {
    const filterResp = page.waitForResponse((r) => r.url().includes('api.practicesoftwaretesting.com/products'));
    const handTools = page.getByRole('checkbox', { name: 'Hand Tools', exact: true });
    await handTools.check();
    await expect(handTools).toBeChecked();
    await filterResp;

    await search(page, 'hammer');
    await expect(page.locator(sel.productName).first()).toBeVisible();

    const cards = page.locator('a.card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const name = (await card.locator(sel.productName).innerText()).trim();
      expect(name.toLowerCase(), `"${name}" should contain "hammer"`).toContain('hammer');
      // Category of each shown product, from the public API
      const id = (await card.getAttribute('href'))!.split('/').pop();
      const res = await request.get(`${API_URL}/products/${id}`);
      expect(res.ok()).toBeTruthy();
      const category = (await res.json()).category?.name;
      expect(HAND_TOOLS_SUBCATEGORIES, `"${name}" category "${category}" should be a Hand Tools category`).toContain(category);
    }
  });
});

test.describe('Cart', () => {
  test('TC-CART-001 Verify adding product with quantity 2 shows toast and updates cart counter', async ({ page }) => {
    await openProductByName(page, PRODUCT_A);
    await expect(page.locator(sel.cartQuantity)).toBeHidden(); // cart is empty

    // 1. detail elements visible
    await expect(page.locator(sel.productName)).toBeVisible();
    await expect(page.locator(sel.unitPrice)).toBeVisible();
    await expect(page.locator(sel.description)).toBeVisible();
    await expect(page.locator(sel.quantity)).toBeVisible();
    await expect(page.locator(sel.addToCart)).toBeVisible();

    // 2. + once -> 2
    await page.locator(sel.increase).click();
    await expect(page.locator(sel.quantity)).toHaveValue('2');

    // 3. add to cart -> toast + counter 2
    await page.locator(sel.addToCart).click();
    await expect(page.getByRole('alert').filter({ hasText: 'Product added to shopping cart' }).first()).toBeVisible();
    await expect(page.locator(sel.cartQuantity)).toHaveText('2');
  });

  test('TC-CART-002 Verify Add to cart is disabled for out-of-stock product', async ({ page, request }) => {
    // Find an out-of-stock product via the public API (in_stock: false)
    let outOfStockId: string | undefined;
    for (let p = 1; p <= 10 && !outOfStockId; p++) {
      const res = await request.get(`${API_URL}/products?page=${p}`);
      if (!res.ok()) break;
      const body = await res.json();
      outOfStockId = body.data?.find((x: { in_stock: boolean }) => x.in_stock === false)?.id;
      if (p >= (body.last_page ?? 1)) break;
    }
    test.skip(!outOfStockId, 'Blocked: no out-of-stock product found in /products API');

    await page.goto(`${BASE_URL}/product/${outOfStockId}`);
    await expect(page.locator(sel.productName)).toBeVisible();
    await expect(page.locator(sel.cartQuantity)).toBeHidden(); // counter before: empty

    const addBtn = page.locator(sel.addToCart);
    await expect(addBtn).toBeDisabled();
    await addBtn.click({ force: true });

    await expect(page.getByRole('alert').filter({ hasText: 'Product added to shopping cart' })).toHaveCount(0);
    await expect(page.locator(sel.cartQuantity)).toBeHidden(); // counter unchanged
  });

  test('TC-CART-003 Verify quantity input rejects 0, negative and text values', async ({ page }) => {
    await openProductByName(page, PRODUCT_A);
    const qty = page.locator(sel.quantity);

    // 1. "-" when quantity is 1 -> stays 1
    await expect(qty).toHaveValue('1');
    await page.locator(sel.decrease).click();
    await expect(qty).toHaveValue('1');

    // 2-3. type invalid values and click Add to cart after each
    for (const value of ['0', '-1', 'abc']) {
      await qty.clear();
      await qty.pressSequentially(value);
      await qty.blur();
      await page.locator(sel.addToCart).click();
      const current = await qty.inputValue();
      const errorShown = await page
        .getByRole('alert')
        .filter({ hasText: /invalid|at least|minimum|must be/i })
        .first()
        .isVisible();
      expect(
        Number(current) >= 1 || errorShown,
        `after entering "${value}": quantity is "${current}", no error shown`,
      ).toBe(true);
    }

    // No item with quantity <= 0 in the cart
    await page.goto(`${BASE_URL}/checkout`);
    const lineQty = page.locator(sel.cartLineQty);
    const n = await lineQty.count();
    for (let i = 0; i < n; i++) {
      const v = await lineQty.nth(i).inputValue();
      expect(Number(v), `cart line ${i + 1} quantity`).toBeGreaterThanOrEqual(1);
    }
  });

  test('TC-CART-004 Verify cart shows correct line totals and cart total', async ({ page }) => {
    // Precondition: A x2, B x1
    await openProductByName(page, PRODUCT_A);
    await page.locator(sel.increase).click();
    await expect(page.locator(sel.quantity)).toHaveValue('2');
    await addToCart(page, '2');
    await openProductByName(page, PRODUCT_B);
    await addToCart(page, '3');

    await openCart(page);
    const rows = page.locator('tbody tr');
    await expect(rows).toHaveCount(2);

    let sum = 0;
    for (let i = 0; i < 2; i++) {
      const row = rows.nth(i);
      const q = Number(await row.locator(sel.cartLineQty).inputValue());
      const unit = money(await row.locator(sel.cartLinePrice).innerText());
      const line = money(await row.locator(sel.cartLineTotal).innerText());
      expect(line, `line ${i + 1}: ${unit} x ${q}`).toBe(round2(unit * q));
      sum += line;
    }
    expect(money(await page.locator(sel.cartTotal).innerText())).toBe(round2(sum));
    await expect(page.locator(sel.cartTotal)).toHaveText(/\d+\.\d{2}/);
  });

  test('TC-CART-005 Verify changing quantity in cart recalculates totals and counter', async ({ page }) => {
    await openProductByName(page, PRODUCT_A);
    await addToCart(page, '1');
    await openCart(page);

    const row = page.locator('tbody tr').first();
    const unit = money(await row.locator(sel.cartLinePrice).innerText());
    const expected = round2(unit * 3);

    const qtyInput = row.locator(sel.cartLineQty);
    await qtyInput.fill('3');
    await qtyInput.press('Tab');

    await expect.poll(async () => money(await row.locator(sel.cartLineTotal).innerText())).toBe(expected);
    await expect.poll(async () => money(await page.locator(sel.cartTotal).innerText())).toBe(expected);
    await expect(page.locator(sel.cartQuantity)).toHaveText('3');
  });

  test('TC-CART-007 Verify guest can proceed from cart to next checkout step', async ({ page }) => {
    await openProductByName(page, PRODUCT_A);
    await addToCart(page, '1');
    await openCart(page);
    await expect(page.locator('tbody tr')).toHaveCount(1);

    await page.locator(sel.proceed1).click();

    // Next step (sign-in / guest) is shown, cart step is gone, still within checkout
    await expect(page.locator(sel.proceed1)).toBeHidden();
    await expect(page).toHaveURL(/\/checkout/);
    await expect(page.locator('[data-test="email"]').first()).toBeVisible();
    // Cart content preserved, payment not completed
    await expect(page.locator(sel.cartQuantity)).toHaveText('1');
    await expect(page.locator('[data-test="finish"]')).toBeHidden();
  });
});
