const puppeteer = require("puppeteer");

async function orderProduct(productName = "wireless mouse") {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: ["--start-maximized"],
  });
  const page = await browser.newPage();

  await page.goto("https://www.flipkart.com", { waitUntil: "networkidle2" });

  // close login popup if shown
  try {
    const closeBtn = await page.waitForSelector("button._2KpZ6l._2doB4z", { timeout: 5000 });
    await closeBtn.click();
  } catch (e) {
    // popup not shown
  }

  const searchInput = await page.waitForSelector("input[name='q']", { timeout: 15000 });
  await searchInput.type(productName, { delay: 100 });
  await searchInput.press("Enter");

  await page.waitForNavigation({ waitUntil: "networkidle2", timeout: 20000 });

  // choose first product
  const firstProduct = await page.waitForSelector("a._1fQZEK, a.s1Q9rs", { timeout: 20000 });
  const productHref = await page.evaluate(el => el.href, firstProduct);
  const [productPage] = await Promise.all([
    browser.newPage(),
    page.goto(productHref, { waitUntil: "networkidle2" }),
  ]);

  // If using same page, no need new page:
  // await firstProduct.evaluate(n => n.click());
  // await page.waitForNavigation({ waitUntil: "networkidle2" });

  // add to cart
  try {
    await productPage.waitForSelector("button._2KpZ6l._2U9uOA._3v1-ww, button._2KpZ6l._2U9uOA._3v1-ww", { timeout: 15000 });
    await productPage.click("button._2KpZ6l._2U9uOA._3v1-ww");
  } catch (e) {
    // maybe button is not ready
  }

  // go to cart
  await productPage.waitForSelector("a._3SkBxJ", { timeout: 15000 });
  await productPage.click("a._3SkBxJ");
  await productPage.waitForNavigation({ waitUntil: "networkidle2", timeout: 20000 });

  // place order
  try {
    const placeOrder = await productPage.$x("//button[contains(., 'PLACE ORDER') or contains(., 'Place Order')]");
    if (placeOrder.length) {
      await placeOrder[0].click();
    }
  } catch (e) {
    console.error("Place order click failed:", e.message);
  }

  console.log("Reached checkout flow. Complete login/payment manually from browser.");
  // keep browser open so user can continue
  // await browser.close();
}

orderProduct("wireless mouse").catch(err => {
  console.error(err);
  process.exit(1);
});