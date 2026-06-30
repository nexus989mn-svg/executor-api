const reporter = require("./reporter");

reporter.subscribe(async (event) => {

  console.log("");
  console.log("========== NEXUS EXECUTOR ==========");
  console.log(`ID: ${event.id}`);
  console.log(`STATUS: ${event.status}`);
  console.log(`PROGRESSO: ${event.progress}%`);

  if (event.logs.length) {
    console.log(`AÇÃO: ${event.logs[event.logs.length - 1].message}`);
  }

  console.log("===================================");
  console.log("");

});

module.exports = {};
