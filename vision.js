class Vision {

  async analyze(page) {

    const state = await page.evaluate(() => {

      const body = document.body.innerText || "";
      const title = document.title || "";

      const buttons = [...document.querySelectorAll("button")]
        .map(e => e.innerText.trim())
        .filter(Boolean);

      const links = [...document.querySelectorAll("a")]
        .map(e => e.innerText.trim())
        .filter(Boolean);

      const inputs = document.querySelectorAll("input").length;

      return {
        title,
        body,
        buttons,
        links,
        inputs
      };

    });

    const text = (
      state.body + " " +
      state.title + " " +
      state.buttons.join(" ") + " " +
      state.links.join(" ")
    ).toLowerCase();

    let screen = "unknown";

    if (
      text.includes("entrar") ||
      text.includes("login") ||
      text.includes("sign in") ||
      text.includes("continuar com google")
    ) {

      screen = "login";

    } else if (

      text.includes("start designing") ||
      text.includes("start designing for free") ||
      text.includes("design") ||
      text.includes("criar um design") ||
      text.includes("create a design") ||
      text.includes("templates") ||
      text.includes("projetos") ||
      text.includes("apresentações") ||
      text.includes("presentations")

    ) {

      screen = "home";

    } else if (

      text.includes("compartilhar") ||
      text.includes("share") ||
      text.includes("redimensionar") ||
      text.includes("resize")

    ) {

      screen = "editor";

    }

    return {
      ...state,
      screen,
      analyzedAt: new Date().toISOString()
    };

  }

}

module.exports = new Vision();
