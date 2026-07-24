import { chromium } from "file:///C:/Users/orili/AppData/Local/Temp/codex-playwright/node_modules/playwright-core/index.mjs";

const browser = await chromium.launchPersistentContext(
  "C:\\Users\\orili\\AppData\\Local\\Temp\\codex-google-profile1",
  {
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    locale: "tr-TR",
    args: [
      "--profile-directory=Profile 1",
      "--disable-blink-features=AutomationControlled",
    ],
    viewport: { width: 1440, height: 1000 },
  },
);

try {
  const page = browser.pages()[0] || (await browser.newPage());
  await page.goto(
    "https://www.google.com/maps/search/?api=1&query=Ati+Kahve+Gen%C3%A7lik+Caddesi+75A+Ankara",
    { waitUntil: "domcontentloaded", timeout: 60_000 },
  );
  await page.waitForTimeout(10_000);

  const ratingMatches = page.getByText("4,8", { exact: true });
  const ratingCount = await ratingMatches.count();
  const ratingHtml = [];
  for (let index = 0; index < ratingCount; index += 1) {
    ratingHtml.push(await ratingMatches.nth(index).evaluate((element) => {
      let current = element;
      const ancestors = [];
      for (let depth = 0; current && depth < 4; depth += 1) {
        ancestors.push(current.outerHTML.slice(0, 1200));
        current = current.parentElement;
      }
      return ancestors;
    }));
  }

  if (ratingCount > 0) {
    await ratingMatches.first().click({ force: true });
    await page.waitForTimeout(6_000);
  }

  const controls = await page.locator("button, a, [role=button]").evaluateAll((elements) =>
    elements
      .map((element) => ({
        tag: element.tagName,
        text: (element.textContent || "").replace(/\s+/g, " ").trim(),
        label: element.getAttribute("aria-label") || "",
        role: element.getAttribute("role") || "",
      }))
      .filter(({ text, label }) => /yorum|yıldız|review|star/i.test(`${text} ${label}`)),
  );

  const visibleText = (await page.locator("body").innerText())
    .split(/\n+/)
    .map((text) => text.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  console.log(JSON.stringify({
    title: await page.title(),
    url: page.url(),
    ratingCount,
    ratingHtml,
    controls,
    visibleText,
  }, null, 2));
} finally {
  await browser.close();
}
