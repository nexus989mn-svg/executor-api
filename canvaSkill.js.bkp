const smart = require("./smartSkills");
const vision = require("./vision");

class CanvaSkill {

  async createProject(page) {

    console.log("[CANVA] Iniciando createProject");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(3000);

    // Vai direto para o editor

    await page.waitForTimeout(3000);

    const state = await vision.analyze(page);

    console.log("[CANVA] Tela:", state.screen);

    try {

      await smart.safeClick(page, 'button:has-text("Accept all cookies")');
      await smart.safeClick(page, 'button:has-text("Aceitar todos os cookies")');

      await page.waitForTimeout(1500);

    } catch (e) {}

    if (state.screen === "login") {
      return {
        success: false,
        needLogin: true,
        message: "Faça login no Canva."
      };
    }

    // Se já entrou no editor, acabou
    if (state.screen === "editor") {
      return {
        success: true,
        screen: "editor",
        message: "Editor aberto."
      };
    }

    const selectors = [
      'button:has-text("Start designing for free")',
      'a:has-text("Start designing for free")',
      'button:has-text("Criar um design")',
      'button:has-text("Create a design")',
      'button:has-text("Design")',
      'a:has-text("Design")',
      '[data-testid="create-design-button"]'
    ];

    for (const selector of selectors) {

      console.log("[CANVA] Testando:", selector);

      try {

        if (await smart.safeClick(page, selector)) {

          await page.waitForLoadState("domcontentloaded");
          await page.waitForTimeout(3000);

          const newState = await vision.analyze(page);

          console.log("[CANVA] Nova tela:", newState.screen);

          if (newState.screen === "editor") {

            return {
              success: true,
              screen: "editor",
              message: "Editor aberto."
            };

          }

        }

      } catch (e) {

        console.log("[CANVA] Falha:", e.message);

      }

    }

    return {
      success: false,
      screen: state.screen,
      buttons: state.buttons,
      message: "Não foi possível abrir o editor."
    };

  }

}

module.exports = new CanvaSkill();
