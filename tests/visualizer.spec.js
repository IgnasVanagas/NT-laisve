const { test, expect } = require("@playwright/test");

async function openViewer(page, path = "/apartamentai") {
  await page.goto(path);
  await expect(page.locator("canvas[data-ready=true]")).toBeVisible();
}

test("building, floor and individual apartment highlights stay synchronized", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await openViewer(page);
  const canvas = page.locator("canvas");
  await expect(page.locator(".inventory-table tbody tr")).toHaveCount(14);
  await page.screenshot({ path: testInfo.outputPath("desktop.png") });
  await page.locator('[data-floor="2"]').hover();
  await expect(canvas).toHaveAttribute("data-hovered", "floor-2");
  await expect(canvas).toHaveAttribute("data-highlighted", "7");
  await page.locator("h1").hover();
  await expect(canvas).toHaveAttribute("data-highlighted", "0");
  await page.locator('[data-floor="1"]').focus();
  await expect(canvas).toHaveAttribute("data-hovered", "floor-1");
  await page.keyboard.press("Enter");
  await expect(page.locator(".floor-apartment-row")).toHaveCount(7);
  await page.locator('[data-apartment="1C"]').hover();
  await expect(canvas).toHaveAttribute("data-hovered", "1C");
  await page.locator('[data-apartment="1C"]').click();
  await expect(page.locator(".apartment-selection-title h2")).toHaveText("103");
  await expect(canvas).toHaveAttribute("data-highlighted", "1");
  await page
    .getByRole("button", { name: "Apžiūrėti 3D interjerą", exact: true })
    .click();
  await expect(canvas).toHaveAttribute("data-mode", "interior");
  await expect(canvas).toHaveAttribute("data-apartment", "1C");
  await page
    .locator(".residence-viewer")
    .screenshot({ path: testInfo.outputPath("studio-interior.png") });
  await page
    .getByRole("button", { name: "Visi 1 aukšto apartamentai" })
    .click();
  await expect(canvas).toHaveAttribute("data-mode", "floor");
  await page
    .locator(".residence-viewer")
    .screenshot({ path: testInfo.outputPath("floor-cutaway.png") });
  await page.locator('[data-apartment="1B"]').click();
  await expect(
    page.locator(".apartment-selection-title .residence-status"),
  ).toHaveText("Parduotas");
  await page
    .getByRole("button", { name: "Apžiūrėti 3D interjerą", exact: true })
    .click();
  await expect(canvas).toHaveAttribute("data-apartment", "1B");
  expect(errors).toEqual([]);
});

test("actual 3D geometry responds to hovering and clicking, while dragging only rotates", async ({
  page,
}) => {
  await openViewer(page);
  const canvas = page.locator("canvas");
  await page.getByRole("button", { name: "Fasadas", exact: true }).click();
  await expect(canvas).toHaveAttribute("data-angle", "front");
  const rect = await canvas.boundingBox();
  let found = null;
  for (let y = 0.35; y < 0.71 && !found; y += 0.035) {
    await page.mouse.move(rect.x + rect.width * 0.38, rect.y + rect.height * y);
    const hover = await canvas.getAttribute("data-hovered");
    if (hover?.startsWith("floor-"))
      found = {
        x: rect.x + rect.width * 0.38,
        y: rect.y + rect.height * y,
        floor: hover.at(-1),
      };
  }
  expect(found).not.toBeNull();
  await page.mouse.click(found.x, found.y);
  await expect(page.locator(".floor-selection h2")).toContainText(
    `${found.floor} aukštas`,
  );
  await page.getByRole("button", { name: "Apartamentą", exact: true }).click();
  await page.mouse.move(found.x + 4, found.y + 3);
  await expect(canvas).toHaveAttribute("data-hovered", /^[12][A-G]$/);
  const id = await canvas.getAttribute("data-hovered");
  await page.mouse.click(found.x + 4, found.y + 3);
  const number = `${id[0]}0${id.charCodeAt(1) - 64}`;
  await expect(page.locator(".apartment-selection-title h2")).toHaveText(
    number,
  );
  await page.mouse.move(found.x, found.y);
  await page.mouse.down();
  await page.mouse.move(found.x + 100, found.y - 20, { steps: 10 });
  await page.mouse.up();
  await expect(page.locator(".apartment-selection-title h2")).toHaveText(
    number,
  );
});

test("camera presets, keyboard zoom, fullscreen and scrolling work", async ({
  page,
}) => {
  await openViewer(page);
  const canvas = page.locator("canvas");
  const perspective = await canvas.screenshot();
  await page.getByRole("button", { name: "Kiemas", exact: true }).click();
  await expect(canvas).toHaveAttribute("data-angle", "courtyard");
  const courtyard = await canvas.screenshot();
  expect(perspective.equals(courtyard)).toBe(false);
  await page.getByRole("button", { name: "Iš viršaus", exact: true }).click();
  await expect(canvas).toHaveAttribute("data-angle", "top");
  await canvas.focus();
  await page.keyboard.press("Home");
  await expect(canvas).toHaveAttribute("data-angle", "perspective");
  const beforeZoom = await canvas.screenshot();
  await page.keyboard.press("+");
  const afterZoom = await canvas.screenshot();
  expect(beforeZoom.equals(afterZoom)).toBe(false);
  await page
    .getByRole("button", { name: "Visas ekranas", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Uždaryti viso ekrano vaizdą" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Visas ekranas", exact: true }),
  ).toBeFocused();
  const rect = await canvas.boundingBox();
  await page.mouse.move(rect.x + rect.width * 0.5, rect.y + rect.height * 0.5);
  await page.mouse.wheel(0, 350);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(100);
});

test("inventory filters combine, sort, reset and open furnished previews", async ({
  page,
}) => {
  await openViewer(page);
  await page.getByLabel("Tik laisvi apartamentai", { exact: true }).check();
  await expect(page.locator(".inventory-table tbody tr")).toHaveCount(10);
  await page.locator(".inventory-filters select").first().selectOption("2");
  await expect(page.locator(".inventory-table tbody tr")).toHaveCount(5);
  await page.locator(".inventory-filters select").nth(1).selectOption("4");
  await expect(page.locator(".inventory-table tbody tr")).toHaveCount(1);
  await page.getByLabel("Didžiausias plotas").fill("70");
  await expect(page.locator(".inventory-empty")).toBeVisible();
  await page.getByRole("button", { name: "Rodyti visus apartamentus" }).click();
  await expect(page.locator(".inventory-table tbody tr")).toHaveCount(14);
  await page.getByLabel("Rikiuoti apartamentus").selectOption("area-asc");
  await expect(page.locator(".inventory-table tbody tr").first()).toContainText(
    "107",
  );
  await page
    .getByRole("button", { name: "Apžiūrėti 203 apartamentą 3D" })
    .click();
  await expect(page.locator("canvas")).toHaveAttribute("data-apartment", "2C");
  await expect(page.locator("canvas")).toHaveAttribute("data-mode", "interior");
  await page.getByRole("button", { name: "Kortelių vaizdas" }).click();
  await expect(page.locator(".inventory-cards article")).toHaveCount(14);
});

test("all fourteen apartment routes render their own furnished model without browser errors", async ({
  page,
}) => {
  test.setTimeout(180000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const floor of [1, 2])
    for (const unit of ["A", "B", "C", "D", "E", "F", "G"]) {
      const id = `${floor}${unit}`;
      await openViewer(page, `/apartamentas/${id}`);
      await expect(page.locator("canvas")).toHaveAttribute(
        "data-mode",
        "interior",
      );
      await expect(page.locator("canvas")).toHaveAttribute(
        "data-apartment",
        id,
      );
      await expect(page.locator(".apartment-selection-title h2")).toHaveText(
        `${floor}0${unit.charCodeAt(0) - 64}`,
      );
      await expect(page.locator(".scene-fallback")).toHaveCount(0);
    }
  expect(errors).toEqual([]);
  const missing = await page.goto("/apartamentas/DOES-NOT-EXIST");
  expect(missing.status()).toBe(404);
});

test("mobile selection, menu, fullscreen and layout remain usable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openViewer(page);
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
  await page.getByRole("button", { name: "Atidaryti meniu" }).click();
  await expect(
    page
      .locator("nav")
      .getByRole("link", { name: "Apie projektą", exact: true })
      .last(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Uždaryti meniu" }).click();
  await page.getByRole("button", { name: "Pasirinkti 2 aukštą" }).click();
  await page.locator('[data-apartment="2C"]').click();
  await page
    .getByRole("button", { name: "Apžiūrėti 3D interjerą", exact: true })
    .click();
  await expect(page.locator("canvas")).toHaveAttribute("data-apartment", "2C");
  await page
    .getByRole("button", { name: "Visas ekranas", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page
    .getByRole("button", { name: "Uždaryti viso ekrano vaizdą" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
});

test("WebGL failure preserves the apartment selection and details", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (
        type === "webgl" ||
        type === "webgl2" ||
        type === "experimental-webgl"
      )
        return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto("/apartamentai");
  await expect(page.locator(".scene-fallback")).toBeVisible();
  await page.locator('[data-floor="2"]').click();
  await page.locator('[data-apartment="2A"]').click();
  await expect(page.locator(".apartment-selection-title h2")).toHaveText("201");
  await expect(
    page.getByRole("link", { name: "Daugiau apie apartamentą" }),
  ).toHaveAttribute("href", "/apartamentas/2A");
});

test.describe("touch gestures", () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  test("one finger orbits, two fingers zoom, and tapping selects a floor", async ({
    page,
  }, testInfo) => {
    await openViewer(page);
    const canvas = page.locator("canvas");
    const rect = await canvas.boundingBox();
    const x = rect.x + rect.width / 2;
    const y = rect.y + rect.height / 2;
    const cdp = await page.context().newCDPSession(page);
    const beforeOrbit = await canvas.screenshot();
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y, id: 1 }],
    });
    for (let step = 1; step <= 5; step++) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + step * 12, y: y - step * 2, id: 1 }],
      });
    }
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    expect(beforeOrbit.equals(await canvas.screenshot())).toBe(false);
    await expect(page.locator(".building-selection")).toBeVisible();
    const beforePinch = await canvas.screenshot();
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [
        { x: x - 25, y, id: 1 },
        { x: x + 25, y, id: 2 },
      ],
    });
    for (let step = 1; step <= 5; step++) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [
          { x: x - 25 - step * 6, y, id: 1 },
          { x: x + 25 + step * 6, y, id: 2 },
        ],
      });
    }
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    expect(beforePinch.equals(await canvas.screenshot())).toBe(false);
    await expect(page.locator(".building-selection")).toBeVisible();
    await page.getByRole("button", { name: "Pasirinkti 1 aukštą" }).tap();
    await expect(page.locator(".floor-apartment-row")).toHaveCount(7);
    await page.screenshot({
      path: testInfo.outputPath("mobile-touch.png"),
      fullPage: true,
    });
    await cdp.detach();
  });
});
