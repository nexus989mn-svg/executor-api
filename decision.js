class Decision {

  next(plan, vision) {

    if (!vision) {
      return {
        action: "analyze",
        reason: "Sem informações da página."
      };
    }

    switch (vision.screen) {

      case "login":
        return {
          action: "login",
          reason: "Tela de login detectada."
        };

      case "home":
        return {
          action: "createProject",
          reason: "Ferramenta pronta."
        };

      case "editor":
        return {
          action: "editProject",
          reason: "Editor aberto."
        };

      default:
        return {
          action: "analyze",
          reason: "Tela desconhecida."
        };

    }

  }

}

module.exports = new Decision();
