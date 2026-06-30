class Reporter {

  constructor() {
    this.listeners = [];
  }

  subscribe(fn) {
    this.listeners.push(fn);
  }

  async send(mission) {

    const payload = {
      id: mission.id,
      status: mission.status,
      progress: mission.progress,
      logs: mission.logs,
      updatedAt: new Date().toISOString()
    };

    for (const fn of this.listeners) {
      try {
        await fn(payload);
      } catch (e) {}
    }

    console.log(
      `[${payload.progress}%] ${
        payload.logs[payload.logs.length - 1]?.message || ""
      }`
    );

    return payload;
  }

}

module.exports = new Reporter();
