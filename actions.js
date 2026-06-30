class Actions {

  constructor(browser) {
    this.browser = browser;
  }

  async run(step) {

    const page = this.browser.getPage();

    switch (step.action) {

      case "goto":
        await page.goto(step.url, {
          waitUntil: "domcontentloaded",
          timeout: 60000
        });
        break;

      case "click":
        await page.click(step.selector);
        break;

      case "type":
        await page.fill(step.selector, step.text);
        break;

      case "press":
        await page.keyboard.press(step.key || step.text);
        break;

      case "wait":
        await page.waitForSelector(step.selector, {
          timeout: 60000
        });
        break;

      case "scroll":
        await page.mouse.wheel(0, Number(step.value || 1000));
        break;

      case "screenshot":
        await page.screenshot({
          path: step.path || "/tmp/executor.png",
          fullPage: true
        });
        break;

      case "extractText":
        return {
          text: await page.locator(step.selector).innerText()
        };

      default:
        throw new Error(`Ação não suportada: ${step.action}`);
    }

    return { success: true };
  }

}

module.exports = Actions;
