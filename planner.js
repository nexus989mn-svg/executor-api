class Planner {

  async create(task = {}) {

    const goal = (task.goal || "").toLowerCase();

    let steps = [];

    if (
      goal.includes("arte") ||
      goal.includes("design") ||
      goal.includes("logo") ||
      goal.includes("banner") ||
      goal.includes("post")
    ) {

      steps = [
        { id:1, action:"research", title:"Pesquisar referências" },
        { id:2, action:"analyze", title:"Analisar referências" },
        { id:3, action:"chooseTool", title:"Escolher ferramenta" },
        { id:4, action:"create", title:"Criar projeto" },
        { id:5, action:"review", title:"Revisar" },
        { id:6, action:"export", title:"Exportar" }
      ];

    } else if (
      goal.includes("lead") ||
      goal.includes("empresa") ||
      goal.includes("cliente")
    ) {

      steps = [
        { id:1, action:"search", title:"Pesquisar empresas" },
        { id:2, action:"collect", title:"Coletar dados" },
        { id:3, action:"validate", title:"Validar contatos" },
        { id:4, action:"save", title:"Salvar resultados" }
      ];

    } else if (
      goal.includes("video")
    ) {

      steps = [
        { id:1, action:"research", title:"Pesquisar referências" },
        { id:2, action:"chooseEditor", title:"Escolher editor" },
        { id:3, action:"generate", title:"Gerar vídeo" },
        { id:4, action:"render", title:"Renderizar" },
        { id:5, action:"download", title:"Baixar vídeo" }
      ];

    } else {

      steps = [
        { id:1, action:"execute", title:"Executar objetivo" }
      ];

    }

    return {
      goal: task.goal,
      rules: task.rules || [],
      createdAt: new Date().toISOString(),
      status: "planned",
      steps
    };

  }

}

module.exports = new Planner();
