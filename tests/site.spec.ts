import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
});

test("inspiracja z wykończenia, podgląd SMS i zachowanie szkicu", async ({ page }) => {
  const section = page.locator("#materialy");
  await section.scrollIntoViewIfNeeded();
  const divider = section.getByRole("slider");
  await divider.press("ArrowRight");
  await expect(divider).toHaveValue("46");
  await section.getByLabel("Oliwka", { exact: true }).check();
  await expect(divider).toHaveAttribute("aria-valuetext", "Dąb 45%, Oliwka 55%");
  await section.getByText("Pokaż wybrany wariant").click();
  await expect(divider).toHaveCount(0);
  const open = section.getByText("Zapytaj o ten wariant");
  await open.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Oliwka i kwarc");
  await dialog.getByLabel("Miejscowość").fill("Łódź");
  await dialog.getByLabel("Przybliżone wymiary").fill("240 × 315 cm");
  await dialog.getByLabel("Szczegóły projektu").fill("Blat & szafki #2");
  await dialog.getByText("Podgląd wiadomości").click();
  const message = await dialog.locator(".message-preview p").innerText();
  for (const fragment of ["Oliwka i kwarc", "Łódź", "240 × 315 cm", "Blat & szafki #2"]) {
    expect(message).toContain(fragment);
  }
  const link = await dialog.getByRole("link", { name: "Otwórz SMS" }).getAttribute("href");
  expect(decodeURIComponent(link!.split("body=")[1])).toBe(message);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(open).toBeFocused();
  await open.click();
  await expect(dialog.getByLabel("Miejscowość")).toHaveValue("Łódź");
  await dialog.getByLabel("Usuń inspirację z wyceny").click();
  await expect(dialog).not.toContainText("Oliwka i kwarc");
});

test("wycena z aktualnej rolki i ręczne odtwarzanie przy ograniczeniu ruchu", async ({ page }) => {
  await page.locator(".intro .filled").click();
  await expect(page).toHaveURL(/#realizacje$/);
  const gallery = page.locator("#realizacje");
  await gallery.getByLabel("Następna rolka").click();
  const video = gallery.locator(".playing video");
  await expect(video).toHaveAttribute("src", "/reels/garderoba.mp4");
  await expect(video).toHaveJSProperty("paused", true);
  await gallery.getByLabel("Odtwórz rolkę").click();
  await expect(video).toHaveJSProperty("paused", false);
  await gallery.getByText("Zapytaj o podobną zabudowę").click();
  await expect(video).toHaveJSProperty("paused", true);
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByLabel("Rodzaj zabudowy")).toHaveValue("Szafy i garderoby");
  await expect(dialog).toContainText("Miejsce na wszystko");
  await page.keyboard.press("Escape");
  await expect(video).toHaveJSProperty("paused", false);
});

test("menu i wycena nawiązują do wybranego wnętrza", async ({page}, testInfo) => {
  await page.getByLabel("Pokaż projekt: Salon").click();
  if (testInfo.project.name === "Mobile") {
    await page.locator(".show-details").click();
    await expect(page.getByRole("dialog")).toContainText("Wnęka na obraz");
    await page.getByRole("dialog").getByText("Zapytaj o wycenę").click();
  } else {
    await page.locator(".quote").click();
  }
  await expect(page.getByLabel("Rodzaj zabudowy")).toHaveValue("Meble do salonu");
  await page.keyboard.press("Escape");
  if (testInfo.project.name === "Mobile") await page.getByLabel("Otwórz menu").click();
  await page.locator("nav").getByText("Materiały").click();
  await expect(page).toHaveURL(/#materialy$/);
  await expect(page.locator("nav a[href='#materialy']")).toHaveAttribute("aria-current", "location");
});

test("przewodnik pomiarowy i dostępność strony oraz formularza", async ({ page }) => {
  await page.getByText("Jak zmierzyć wnękę?").click();
  await expect(page.getByText(/Zapisz w centymetrach/)).toBeVisible();
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  const violations = async () => (await new AxeBuilder({ page }).analyze()).violations
    .map(v => ({ id: v.id, elements: v.nodes.map(n => n.target) }));
  expect(await violations()).toEqual([]);
  await page.getByText("Przygotuj zapytanie").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await violations()).toEqual([]);
});

test("automatyczne przełączanie rolek i pauza poza ekranem", async ({page}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".intro .filled").click();
  const video = page.locator(".playing video");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  await video.evaluate((v: HTMLVideoElement) => { v.currentTime = v.duration - .3; });
  await expect(video).toHaveAttribute("src", "/reels/garderoba.mp4");
  await expect(video).toHaveJSProperty("paused", false);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(video).toHaveJSProperty("paused", true);
});

test("etapy współpracy, klawiatura i wycena komody", async ({ page }, testInfo) => {
  if (testInfo.project.name === "Mobile") await page.getByLabel("Otwórz menu").click();
  const link = page.locator("nav").getByText("Współpraca");
  await link.click();
  await expect(page).toHaveURL(/#wspolpraca$/);
  await expect(link).toHaveAttribute("aria-current", "location");
  const section = page.locator("#wspolpraca");
  const panel = section.getByRole("tabpanel");
  const tabs = section.getByRole("tab");
  await expect(tabs).toHaveCount(6);
  await expect(panel).toContainText("Pierwsza rozmowa");
  const initialHeight = await section.evaluate(el => el.clientHeight);
  await section.getByLabel("Następny etap").click();
  await expect(panel).toContainText("Pomiar wnętrza");
  await expect(section.getByText("1800 mm")).toBeVisible();
  await tabs.nth(1).press("ArrowRight");
  await expect(tabs.nth(2)).toBeFocused();
  await expect(panel).toContainText("Projekt mebla");
  await expect(section.getByText("650 mm")).toBeVisible();
  await tabs.nth(2).press("End");
  await expect(panel).toContainText("Montaż i odbiór");
  await tabs.nth(5).press("ArrowRight");
  await expect(tabs.first()).toBeFocused();
  await section.getByRole("tab", { name: "Produkcja" }).click();
  await expect(panel).toContainText("W pracowni");
  await section.getByLabel("Poprzedni etap").click();
  await expect(panel).toContainText("Wycena projektu");
  expect(await section.evaluate(el => el.clientHeight)).toBe(initialHeight);
  const quote = section.getByText("Wyceń podobny mebel");
  await quote.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByLabel("Rodzaj zabudowy")).toHaveValue("Meble do salonu");
  await expect(dialog).toContainText("Komoda z ryflowanymi frontami");
  await page.keyboard.press("Escape");
  await expect(quote).toBeFocused();
  await expect(section.getByRole("tab", { selected: true })).toHaveAccessibleName("Wycena");
});

test("zmiana etapów współpracy gestem i strzałkami przy włączonych animacjach", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.getByText("Zobacz, jak pracujemy").click();
  const section = page.locator("#wspolpraca");
  const image = section.locator("img").first();
  const selected = section.getByRole("tab", { selected: true });
  await expect(image).toBeInViewport();
  if (!isMobile) {
    await section.getByRole("tab", {name: "Rozmowa"}).press("ArrowLeft");
    await expect(selected).toHaveAccessibleName("Montaż");
    await expect(section.locator('img[src="/process/montaz.webp"]')).toHaveCSS("opacity", "1");
    await selected.press("Home");
    await expect(selected).toHaveAccessibleName("Rozmowa");
    await expect(image).toHaveCSS("opacity", "1");
    return;
  }
  const drag = async (x: number, y: number) => {
    await image.dispatchEvent("touchstart", { touches: [{identifier: 1, clientX: 230, clientY: 215}] });
    await image.dispatchEvent("touchend", { changedTouches: [{identifier: 1, clientX: x, clientY: y}] });
  };
  await drag(170, 110);
  await expect(selected).toHaveAccessibleName("Rozmowa");
  await drag(90, 210);
  await expect(selected).toHaveAccessibleName("Pomiar");
  await drag(350, 240);
  await expect(selected).toHaveAccessibleName("Rozmowa");
});
