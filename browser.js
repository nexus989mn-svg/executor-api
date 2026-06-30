const { chromium } = require("playwright");

class Browser {

  constructor() {
    this.context = null;
    this.page = null;
  }

  async start() {

    try {
      if (
        this.context &&
        this.page &&
        !this.page.isClosed()
      ) {
        return;
      }
    } catch (e) {
      this.context = null;
      this.page = null;
    }

    this.context = await chromium.launchPersistentContext(
      "/home/opc/.executor-profile",
      {
        executablePath: "/usr/bin/chromium-browser",
        headless: false,
        viewport: null,
        args: [
          "--no-sandbox",
          "--disable-dev-shm-usage",
          "--disable-gpu",
          "--start-maximized"
        ]
      }
    );

    this.page =
      this.context.pages()[0] ||
      await this.context.newPage();

    console.log("Browser iniciado.");
  }

  getPage() {
    return this.page;
  }

}

module.exports = new Browser();
