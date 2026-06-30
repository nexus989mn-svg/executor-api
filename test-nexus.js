const nexus = require("./index");

(async () => {

  const result = await nexus.run({
    agent: "designer",
    goal: "Criar uma arte para uma pizzaria anunciando 2 pizzas grandes por R$ 69,90",
    rules: [
      "Pesquisar referências antes de criar",
      "Não copiar layouts",
      "Usar template apenas como base",
      "Criar composição original",
      "Revisar antes de exportar"
    ]
  });

  console.log(JSON.stringify(result, null, 2));

})();
