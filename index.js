require("./events");

const taskEngine = require("./taskEngine");

module.exports = {
  run: async (payload) => {
    return await taskEngine.run(payload);
  }
};
