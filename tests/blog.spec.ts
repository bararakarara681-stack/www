import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import sharp from "sharp";
import { posts } from "../app/blog/posts";
import { absolute, siteUrl } from "../app/site";
import { preview, services } from "../app/data";

test("blog, spis treści, udostępnianie i powrót do oferty", async ({ page, isMobile, context }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("#blog a[href^='/blog/']")).toHaveCount(Math.min(4, posts.length));
  await expect(page.locator("footer a[href='/blog']")).toBeVisible();
  if (isMobile) await page.getByLabel("Otwórz menu").click();
  await page.locator("header a[href='/blog']").click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.locator("main article")).toHaveCount(posts.length);

  const audit = async () => {
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(v => ({ id: v.id, elements: v.nodes.map(n => n.target) }))).toEqual([]);
  };
  await audit();
  const post = posts[0];
  await page.getByRole("heading", { name: post.title }).click();
  await expect(page.locator("h1")).toHaveText(post.title);
  await audit();
  await page.getByRole("navigation", { name: "Spis treści" }).getByRole("link").nth(1).click();
  await expect(page.locator("#czesc-2 h2")).toBeInViewport();

  const copy = page.getByRole("button", { name: "Kopiuj link do artykułu" });
  const url = absolute("/blog/" + post.slug);
  if (isMobile) {
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
    await copy.click();
    const input = page.getByLabel("Skopiuj zaznaczony adres");
    await expect(input).toHaveValue(url);
    await expect(input).toBeFocused();
  } else {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await copy.click();
    await expect(page.getByRole("status")).toHaveText("Skopiowano link");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(url);
  }
  await page.getByText("Poznaj naszą ofertę").click();
  await expect(page).toHaveURL(/\/#oferta$/);
  await expect(page.locator("#oferta h2")).toBeInViewport();
});

test.describe("indeksowanie i podglądy linków", () => {
  test.use({ javaScriptEnabled: false });

  test("mapa witryny, HTML i grafiki dostępne bez JS", async ({ page, request, isMobile }) => {
    await page.setExtraHTTPHeaders({ "User-Agent": isMobile ? "Googlebot/2.1" : "facebookexternalhit/1.1" });
    const paths = ["/", "/blog", ...posts.map(post => "/blog/" + post.slug)];
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Allow: /");
    expect(robots.includes("Sitemap: " + absolute("/sitemap.xml"))).toBe(!preview);
    const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
    expect(urls).toEqual(preview ? [] : paths.map(absolute));

    const images = new Set<string>();
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of paths) {
      const response = await page.goto(path, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      const content = async (name: string) => {
        const key = name.startsWith("og:") ? "property" : "name";
        const el = page.locator(`head meta[${key}="${name}"]`);
        await expect(el).toHaveAttribute("content", /.+/);
        return (await el.getAttribute("content"))!;
      };
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("head link[rel=canonical]")).toHaveJSProperty("href", absolute(path));
      expect((await content("robots")).includes("noindex")).toBe(preview);
      expect(new URL(await content("og:url")).href).toBe(absolute(path));
      const article = path.startsWith("/blog/");
      expect(await content("og:type")).toBe(article ? "article" : "website");
      expect(await content("og:title")).toBe(await page.title());
      titles.add(await page.title());
      const description = await content("description");
      expect(await content("og:description")).toBe(description);
      expect(await content("twitter:title")).toBe(await page.title());
      expect(await content("twitter:description")).toBe(description);
      descriptions.add(description);

      const image = await content("og:image");
      expect(new URL(image).origin).toBe(new URL(siteUrl).origin);
      expect(await content("twitter:card")).toBe("summary_large_image");
      expect(await content("twitter:image")).toBe(image);
      expect(await content("og:image:width")).toBe("1200");
      expect(await content("og:image:height")).toBe("630");
      const file = await request.get(new URL(image).pathname);
      expect(file.status()).toBe(200);
      expect(file.headers()["content-type"]).toBe("image/jpeg");
      expect(await sharp(await file.body()).metadata()).toMatchObject({ format: "jpeg", width: 1200, height: 630 });
      images.add(image);

      const graph = (await page.locator('script[type="application/ld+json"]').allTextContents())
        .flatMap(script => JSON.parse(script)["@graph"]);
      const types = graph.map(item => item["@type"]);
      expect(types).toContain("Organization");
      expect(types).toContain(article ? "BlogPosting" : path === "/blog" ? "Blog" : "WebPage");
      const studio = graph.find(item => item["@type"] === "Organization");
      expect(studio.location.name).toBe("Radomsko");
      expect(studio.areaServed).toEqual({ "@type": "Country", name: "Polska" });
      if (path === "/") {
        await expect(page).toHaveTitle(/Meble na wymiar z montażem w całej Polsce/);
        expect(description).toContain("w całej Polsce");
        await expect(page.locator("#start .copy p")).toContainText("w całej Polsce");
        const home = graph.find(item => item["@type"] === "WebPage");
        expect(home.keywords).toContain("meble na wymiar z montażem w całej Polsce");
        expect(home.mainEntity.itemListElement).toHaveLength(services.length);
        for (const offer of home.mainEntity.itemListElement) {
          expect(offer.itemOffered.areaServed).toEqual(studio.areaServed);
        }
        await expect(page.locator('#pytania a[href="#zasieg"]')).toHaveCount(1);
        const guides = await page.locator('#pytania a[href^="/blog/"]').evaluateAll(links => links.map(link => link.getAttribute("href")));
        expect(guides.length).toBeGreaterThan(0);
        for (const href of guides) expect(paths).toContain(href);
      }
      if (article) {
        const post = posts.find(post => path === "/blog/" + post.slug)!;
        const tags = await page.locator('head meta[property="article:tag"]').evaluateAll(
          elements => elements.map(el => el.getAttribute("content"))
        );
        expect(tags).toEqual(post.tags);
        expect(graph.find(item => item["@type"] === "BlogPosting").keywords).toEqual(tags);
        expect(types).toContain("BreadcrumbList");
        await expect(page.locator("article h1")).toHaveText(graph.find(item => item["@type"] === "BlogPosting").headline);
      }
    }
    for (const values of [titles, descriptions, images]) expect(values.size).toBe(paths.length);
    expect((await page.goto("/blog/brak-wpisu"))?.status()).toBe(404);
    await expect(page.locator('meta[name=robots][content*=noindex]')).toHaveCount(1);
    expect((await request.get("/udostepnij/brak.jpg")).status()).toBe(404);
  });
});
