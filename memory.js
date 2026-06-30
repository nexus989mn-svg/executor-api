class Memory {

  constructor() {
    this.task = null;
    this.history = [];
  }

  start(plan) {
    this.task = plan;
    this.history = [];
  }

  add(step, data = {}) {
    this.history.push({
      time: new Date().toISOString(),
      step,
      data
    });
  }

  finish(result = {}) {
    return {
      plan: this.task,
      history: this.history,
      result
    };
  }

}

module.exports = new Memory();
