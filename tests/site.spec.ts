import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
});

test("inspiracja z garderoby, podgląd SMS i zachowanie szkicu", async ({ page }) => {
  await page.getByLabel("Pokaż projekt: Garderoba").click();
  await page.locator(".intro .filled").click();
  await expect(page.locator("video")).toHaveAttribute("src","/reels/garderoba.mp4");
  const open = page.locator("header .quote");
  await open.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Miejsce na wszystko");
  await dialog.getByText("Dalej").click();
  await dialog.getByLabel("Drzwi").selectOption("Uchylne");
  await dialog.getByLabel("Miejscowość").fill("Łódź");
  await dialog.getByLabel("Przybliżone wymiary").fill("240 × 315 cm");
  await dialog.getByLabel("Szczegóły projektu").fill("Blat & szafki #2");
  await dialog.getByText("Podgląd wiadomości").click();
  const message = await dialog.locator(".message-preview p").innerText();
  for (const fragment of ["Miejsce na wszystko", "Drzwi — Uchylne", "Łódź", "240 × 315 cm", "Blat & szafki #2"]) {
    expect(message).toContain(fragment);
  }
  const link = await dialog.getByRole("link", { name: "Otwórz SMS" }).getAttribute("href");
  expect(decodeURIComponent(link!.split("body=")[1])).toBe(message);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(open).toBeFocused();
  await open.click();
  await dialog.getByText("Wstecz").click();
  await expect(dialog.getByLabel("Miejscowość")).toHaveValue("Łódź");
  await dialog.getByText("Wstecz").click();
  await dialog.getByLabel("Usuń inspirację z wyceny").click();
  await expect(dialog.locator(".chosen-finish")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await open.click();
  await expect(dialog.locator(".chosen-finish")).toHaveCount(0);
  await dialog.getByText("Dalej").click();
  await dialog.getByText("Jak podać wymiary?").click();
  await expect(dialog.getByText(/Podaj szerokość/)).toBeVisible();
  await expect(dialog.getByLabel("Przybliżone wymiary")).toHaveValue("240 × 315 cm");
  await dialog.getByText("Podgląd wiadomości").click();
  await expect(dialog.locator(".message-preview p")).not.toContainText("Miejsce na wszystko");
  await dialog.getByText("Wstecz").click();
  await dialog.getByText("Wstecz").click();
  await dialog.getByText(/Dodaj inspirację/).click();
  await expect(dialog.locator(".chosen-finish")).toContainText("Miejsce na wszystko");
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
  await expect(page.locator("#start").getByRole("button", { name: "Detale" })).toHaveCount(0);
  await page.locator("header .quote").click();
  await expect(page.getByLabel("Rodzaj zabudowy")).toHaveValue("Meble do salonu");
  await page.keyboard.press("Escape");
  if (testInfo.project.name === "Mobile") await page.getByLabel("Otwórz menu").click();
  await page.locator("nav").getByText("FAQ").click();
  await expect(page).toHaveURL(/#pytania$/);
  await expect(page.locator("nav a[href='#pytania']")).toHaveAttribute("aria-current", "location");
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
  await page.locator("#realizacje").evaluate(el=>el.scrollIntoView({behavior:"instant"}));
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
  if (isMobile) await page.getByLabel("Otwórz menu").click();
  const processLink = page.locator('nav a[href="#wspolpraca"]');
  await processLink.click();
  await expect(page).toHaveURL(/#wspolpraca$/);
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

test("wybór wnętrza klawiaturą i oznaczenie końca strony", async ({ page, isMobile }) => {
  const selector = page.getByRole("group", { name: "Wybierz wnętrze" });
  await expect(selector.getByRole("button")).toHaveCount(4);
  const first = selector.getByLabel("Pokaż projekt: Kuchnia");
  if (isMobile) {
    await first.press("ArrowRight");
  } else {
    const marker = page.getByRole("button", { name: "Blat z marmuru" });
    await marker.click();
    await expect(marker).toHaveAttribute("aria-expanded", "true");
    await marker.press("ArrowRight");
  }
  const next = selector.getByLabel("Pokaż projekt: Garderoba");
  await expect(next).toBeFocused();
  await expect(next).toHaveAttribute("aria-current", "true");
  await next.press("ArrowLeft");
  await expect(first).toBeFocused();
  if (isMobile) await page.setViewportSize({ width: 768, height: 1024 });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('nav [href="#kontakt"]')).toHaveAttribute("aria-current", "location");
});

test("rysunek oferty, wycena właściwego mebla i ręczne kopiowanie SMS", async ({ page, isMobile }) => {
  const offer = page.locator("#oferta");
  await page.locator('.intro [href="#oferta"]').click();
  const drawings = new Set<string>();
  const entries = offer.locator(".service h3 button");
  await expect(entries).toHaveCount(7);
  for (const button of await entries.all()) {
    if (await button.getAttribute("aria-expanded") !== "true") await button.click();
    const plan = offer.locator(isMobile ? ".answer:not([inert]) .plan svg" : ".drawing .plan svg");
    await expect(plan).toBeVisible();
    drawings.add(await plan.innerHTML());
  }
  expect(drawings.size).toBe(7);
  await offer.locator(".answer:not([inert])").getByRole("button", { name: "Zapytaj o wycenę" }).click();
  const form = page.getByRole("dialog");
  await expect(form.getByLabel("Rodzaj zabudowy")).toHaveValue("Zabudowy przedpokoju");
  await form.getByText("Dalej").click();
  await form.getByLabel("Szczegóły projektu").fill("Ławka z szufladą na buty. ".repeat(24));
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await form.getByText("Podgląd wiadomości").click();
  const copy = form.getByRole("button", { name: "Kopiuj tekst" });
  await expect(copy).toBeInViewport();
  await copy.click();
  await expect(form.getByRole("status")).toContainText("Skopiuj zaznaczony tekst");
  const preview = await form.locator(".message-preview p").textContent();
  expect(await page.evaluate(() => window.getSelection()?.toString().trim())).toBe(preview?.trim());
  await expect(form.getByRole("link", {name: "Otwórz SMS"})).toBeInViewport();
});

test("jedno źródło filmu, przewijanie i wybór rolki po numerze", async ({ page }) => {
  const gallery = page.locator("#realizacje");
  await expect(gallery.locator("video[src]")).toHaveCount(0);
  await page.locator(".intro .filled").click();
  await expect(gallery.locator("video[src]")).toHaveCount(1);
  const video = gallery.locator("video");
  await gallery.getByLabel("Odtwórz rolkę").click();
  const timeline = gallery.getByRole("slider", { name: "Przewiń rolkę" });
  await expect(timeline).toBeEnabled();
  await gallery.getByLabel("Wstrzymaj rolkę").click();
  await timeline.press("Home");
  await timeline.press("ArrowRight");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeCloseTo(.1, 1);
  await expect(video).toHaveAttribute("src", "/reels/kuchnia.mp4");
  await gallery.getByLabel("Pokaż rolkę: Salon").click();
  await expect(video).toHaveAttribute("src", "/reels/salon.mp4");
  await expect(video).toHaveJSProperty("paused", true);
  await expect(gallery.locator(".reel.before img, .reel.after img")).toHaveCount(2);
  await gallery.getByLabel("Pokaż rolkę: Salon").press("ArrowRight");
  await expect(gallery.getByLabel("Pokaż rolkę: Łazienka")).toBeFocused();
  await expect(video).toHaveAttribute("src", "/reels/lazienka.mp4");
});

test("oceny pozostają widoczne, a rysunek pojawia się tylko na czas zmiany wnętrza", async ({ page }) => {
  const hero = page.locator("#start");
  await expect(hero.getByRole("button", { name: /rysunek|pokaz wnętrz/i })).toHaveCount(0);
  await expect(hero.locator(".overline")).toHaveCount(0);
  await expect(hero.locator(".room-trace")).toHaveCSS("opacity", "0");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await hero.getByLabel("Pokaż projekt: Garderoba").click();
  const drawing = hero.locator(".scene-1 .room-trace");
  await expect(drawing).toHaveCSS("animation-name", "drafting");
  await expect(drawing).toHaveCSS("opacity", "1");
  await expect(drawing).toHaveCSS("opacity", "0");
  const facebook = hero.getByRole("img", { name: "Facebook 4,8 na 5" });
  const google = hero.getByRole("img", { name: "Google 4,9 na 5" });
  await expect(facebook).toBeInViewport({ ratio: 1 });
  await expect(google).toBeInViewport({ ratio: 1 });
  const first = (await facebook.boundingBox())!;
  const second = (await google.boundingBox())!;
  expect(first.x).toBeCloseTo(second.x);
  expect(first.y + first.height).toBeLessThanOrEqual(second.y);
  expect(second.y + second.height).toBeLessThan((await hero.locator("h1").boundingBox())!.y);
});

test("wycena zachowuje wybrane wnętrze po zakończeniu filmu", async ({page})=>{
  await expect(page.locator("#materialy")).toHaveCount(0);
  for (const [i,id] of ["kuchnia","garderoba","salon","lazienka"].entries()) {
    await page.locator(".thumbnails button").nth(i).click();
    await page.locator(".intro .filled").click();
    await expect(page.locator("video")).toHaveAttribute("src","/reels/"+id+".mp4");
    await page.locator("video").dispatchEvent("ended");
    await page.locator("header .quote").click();
    await expect(page.locator(".chosen-finish img")).toHaveAttribute("src","/images/"+id+".webp");
    await page.keyboard.press("Escape");
    await page.locator(".footer-line .circle").click();
  }
});

test("wszystkie typy mebli mają własne pytania i szkice",async ({page})=>{
  await page.locator("header .quote").click();
  const dialog=page.getByRole("dialog");
  const types=dialog.getByLabel("Rodzaj zabudowy");
  const labels=["Układ kuchni","Drzwi","Umywalka","Rodzaj mebla","Rodzaj mebla","Stanowiska","Wyposażenie"];
  for(let i=0;i<7;i++){
    await types.selectOption({index:i});
    await dialog.getByText("Dalej").click();
    const question=dialog.getByLabel(labels[i]);
    await expect(question).toHaveValue("");
    await question.selectOption({index:1});
    await dialog.getByLabel("Przybliżone wymiary").fill("Projekt "+i);
    await dialog.getByText("Wstecz").click();
  }
  await types.selectOption({index:0});
  await dialog.getByText("Dalej").click();
  await expect(dialog.getByLabel("Przybliżone wymiary")).toHaveValue("Projekt 0");
  await expect(dialog.getByLabel("Układ kuchni")).toHaveValue("Jedna ściana");
});

test("świadomy wybór zatrzymuje rotację przy włączonych animacjach", async ({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.getByLabel("Pokaż projekt: Salon").click();
  await page.locator(".intro .filled").click();
  const video=page.locator("video");
  await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.currentTime)).toBeGreaterThan(0);
  await video.evaluate((v:HTMLVideoElement)=>{ v.currentTime=v.duration-.25; });
  await expect(video).toHaveJSProperty("ended", true);
  await expect(video).toHaveAttribute("src","/reels/salon.mp4");
  await page.locator(".reel-quote").click();
  await expect(page.getByRole("dialog")).toContainText("Domowa biblioteka");
});

test("wybór wnętrza zachowuje ostatni kadr podczas wolnego pobierania", async ({page})=>{
  const hero = page.locator("#start");
  const buttons = hero.locator(".thumbnails button");
  await expect(hero.locator(".room-label")).toHaveText(["Kuchnia","Garderoba","Salon","Łazienka"]);
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/images/salon.webp", async route => { await gate; await route.continue(); });
  try {
    await buttons.nth(2).click();
    await expect(hero.locator(".backdrop")).toHaveAttribute("aria-busy","true");
    await expect(hero.locator(".scene-0 img")).toBeVisible();
    await buttons.nth(3).click();
    await expect(hero.locator(".scene-3 img")).toBeVisible();
  } finally {
    release();
  }
  await expect(hero.locator(".backdrop")).toHaveAttribute("aria-busy","false");
  await expect(buttons.nth(3)).toHaveAttribute("aria-current","true");
  await expect(hero.locator(".scene-2")).toHaveCount(0);
});

test("mapa pokazuje zasięg i odległość od pracowni w Radomsku", async ({ page, isMobile }) => {
  const map = page.getByRole("region", { name: /Produkujemy w Radomsku/ });
  await expect(map).toContainText("Działamy w całej Polsce");
  for (const name of ["Łódź", "Warszawa", "Kraków", "Wrocław", "Katowice"]) {
    const city = map.getByRole("button", { name, exact: true });
    if (isMobile) await city.tap();
    else await city.press("Enter");
    await expect(city).toHaveAttribute("aria-pressed", "true");
    await expect(map.getByRole("status")).toContainText(name);
  }
  await expect(map.getByRole("status")).toContainText("94 km");
  await map.getByRole("button", { name: "Katowice" }).click();
  await expect(map.getByRole("status")).toContainText("Wybierz miasto");
});

test("nawigacja prowadzi do oferty, mapy i opinii", async ({ page, isMobile }) => {
  if (isMobile) await page.getByLabel("Otwórz menu").click();
  const link = page.getByRole("navigation").getByRole("link", { name: "Zasięg" });
  await link.click();
  await expect(page).toHaveURL(/#zasieg$/);
  await expect(page.locator("#zasieg h2")).toBeInViewport();
  await expect(page.locator('nav a[href="#zasieg"]')).toHaveAttribute("aria-current", "location");
  await expect(page.locator('footer a[href="#zasieg"]')).toBeVisible();
  await expect(page.locator('a[href="#o-nas"], #o-nas')).toHaveCount(0);
  await expect(page.locator(".hero .scroll")).toHaveAttribute("href", "#oferta");
  await page.locator('footer a[href="#opinie"]').click();
  await expect(page.locator("#opinie h2")).toBeInViewport();
  await expect(page.locator("#opinie h2")).toHaveText("Opinie w Google");
  const cards = page.getByRole("group", { name: "Opinie przykładowe" });
  await expect(cards.getByText("Opinia przykładowa")).toHaveCount(5);
  await page.getByLabel("Następne opinie").click();
  await expect(page.getByLabel("Pokaż zestaw opinii 2")).toHaveAttribute("aria-current", "true");
  const more = cards.getByRole("button", { name: "Czytaj więcej" }).nth(1);
  await more.click();
  await expect(cards.getByRole("button", { name: "Zwiń" })).toHaveAttribute("aria-expanded", "true");
});

test("szybki kontakt na telefonie nie przesłania nawigacji i wyceny", async ({ page, isMobile }) => {
  const quick = page.getByRole("region", { name: "Szybki kontakt" });
  if (!isMobile) {
    await expect(quick).toBeHidden();
    return;
  }
  const call = quick.getByRole("link", { name: /Zadzwoń/ });
  await expect(call).toHaveAttribute("href", "tel:+48882457584");
  const chat = quick.getByLabel(/Messenger/);
  const a = await call.boundingBox();
  const b = await chat.boundingBox();
  const size = page.viewportSize()!;
  expect(a!.x).toBeLessThan(32);
  expect(size.width - b!.x - b!.width).toBeLessThan(32);
  expect(a!.y).toBeGreaterThan(size.height - 98);
  expect(a!.y).toBe(b!.y);
  const thumbs = await page.locator(".thumbnails").boundingBox();
  expect(thumbs!.y + thumbs!.height).toBeLessThan(a!.y);
  if (await chat.getAttribute("popoverTarget")) {
    await chat.tap();
    await expect(quick.getByRole("link", { name: "Napisz SMS" })).toHaveAttribute("href", "sms:+48882457584");
    await page.keyboard.press("Escape");
  } else {
    await expect(chat).toHaveAttribute("href", /^https:\/\//);
  }
  await page.getByLabel("Otwórz menu").click();
  await expect(quick).toBeHidden();
  await page.getByLabel("Zamknij menu").click();
  await page.locator("header .quote").click();
  await expect(quick).toBeHidden();
  await page.keyboard.press("Escape");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(call).toBeInViewport();
  await expect(chat).toBeInViewport();
});

test("pasek społecznościowy przy prawej krawędzi pozostaje dostępny po przewinięciu", async ({page}) => {
  const links = page.getByRole("complementary", {name: "Znajdź Proportio Studio"});
  for (const [name, host] of [["Google", "google.com"], ["Facebook", "facebook.com"], ["Instagram", "instagram.com"], ["TikTok", "tiktok.com"]]) {
    const link = links.getByRole("link", {name: new RegExp(name)});
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.hostname.replace(/^www\./, "")).toBe(host);
    await expect(link).toHaveAttribute("target", "_blank");
  }
  const expectCentered = async () => {
    await expect(links).toBeInViewport({ ratio: 1 });
    const box = (await links.boundingBox())!;
    const size = page.viewportSize()!;
    expect(box.x + box.width).toBeCloseTo(size.width);
    expect(box.y + box.height / 2).toBeCloseTo(size.height / 2);
  };
  await expectCentered();
  await page.locator("#zasieg").scrollIntoViewIfNeeded();
  await expectCentered();
  await page.locator("header .quote").click();
  await expect(links).toBeHidden();
});

test("przekroje oferty i dwa układy szafy", async ({ page }) => {
  const offer = page.locator("#oferta");
  await page.locator('.intro [href="#oferta"]').click();
  for (const [i, button] of (await offer.locator(".service h3 button").all()).entries()) {
    if (i) await button.click();
    const cut = offer.getByRole("button", { name: "Przekrój", exact: true });
    await expect(cut).toHaveAttribute("aria-pressed", "false");
    await cut.click();
    await expect(cut).toHaveAttribute("aria-pressed", "true");
    await expect(offer.locator(".plan:visible [data-cutaway]")).toBeVisible();
    if (i === 1) {
      await offer.getByRole("button", { name: "Więcej półek" }).click();
      await expect(offer.locator(".plan:visible [data-cutaway]")).toHaveAttribute("data-cutaway", "shelves");
    }
    await offer.getByRole("button", { name: "Fronty", exact: true }).click();
    await expect(offer.locator(".plan:visible [data-cutaway]")).toHaveCount(0);
  }
});

test("porównanie rysunku i gotowej komody nie zmienia etapu", async ({ page }) => {
  const section = page.locator("#wspolpraca");
  const tab = section.getByRole("tab", { name: "Montaż" });
  await tab.click();
  const slider = section.getByRole("slider", { name: "Udział rysunku" });
  await expect(slider).toHaveValue("50");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("51");
  await section.getByRole("button", { name: "Gotowy mebel" }).click();
  await expect(slider).toHaveValue("0");
  await section.getByRole("button", { name: "Rysunek" }).click();
  await expect(slider).toHaveValue("100");
  await expect(tab).toHaveAttribute("aria-selected", "true");
});

test("pokaz wnętrz, nocne oświetlenie i zatrzymanie po wyborze", async ({ page }) => {
  const hero = page.locator("#start");
  const status = hero.getByRole("status");
  await expect(hero.getByRole("button", { name: "Oświetlenie nocne" })).toHaveCount(0);
  await expect(status).toHaveAttribute("aria-live", "polite");
  await expect(hero.locator(".scene")).toHaveCSS("mask-image", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(status).toHaveAttribute("aria-live", "off");
  await expect(hero).toHaveAttribute("data-night", "false");
  await expect(hero).toHaveAttribute("data-night", "true");
  await expect(hero.getByLabel("Pokaż projekt: Kuchnia")).toHaveAttribute("aria-current", "true");
  await expect(hero.locator(".scene-1 img")).toBeVisible({ timeout: 6000 });
  await expect(hero.locator(".scene-1")).not.toHaveCSS("mask-image", "none");
  await expect(hero).toHaveAttribute("data-night", "false");
  await expect(hero).toHaveAttribute("data-night", "true");
  await hero.getByLabel("Pokaż projekt: Salon").click();
  await expect(status).toHaveAttribute("aria-live", "polite");
  await expect(hero).toHaveAttribute("data-night", "false");
  await expect(hero.locator(".scene-2 img")).toBeVisible();
});

test("ekran wejściowy czeka na pierwsze zdjęcie i pomija bezpośrednie linki", async ({ page }) => {
  const intro = page.locator("[data-studio-intro]");
  await expect(intro).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/images/kuchnia.webp", async route => {
    await gate;
    await route.continue();
  });
  try {
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(intro).toBeVisible();
    await expect(intro).toHaveAttribute("data-opening", "false");
  } finally {
    release();
  }
  await expect(intro).toHaveCount(0);
  await expect(page.locator("#start .scene img")).toBeVisible();
  await page.goto("/?test=anchor#oferta", { waitUntil: "domcontentloaded" });
  await expect(intro).toBeHidden();
  await expect(page.locator('link[rel="icon"][href^="/favicon.ico"]')).toHaveCount(1);
  await expect(page.locator('link[rel="icon"][href^="/icon.svg"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
});

test("awaria pobierania skryptów nie zasłania strony ani tekstu hero", async ({page}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.route(/\.js(\?.*)?$/, route => route.abort());
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("[data-studio-intro]")).toBeHidden();
  await expect(page.locator("#start h1")).toHaveCSS("opacity", "1");
  await expect(page.locator("#start .copy p")).toHaveCSS("opacity", "1");
  await expect(page.locator("#start .room-trace")).toHaveCSS("opacity", "0");
});
