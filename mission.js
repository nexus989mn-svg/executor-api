class Mission {

  create(data = {}) {

    return {
      id: Date.now().toString(),
      agent: data.agent || "nexus",
      goal: data.goal || "",
      context: data.context || {},
      rules: data.rules || [],
      status: "waiting",
      progress: 0,
      logs: [],
      startedAt: new Date().toISOString()
    };

  }

  log(mission, message, progress = null) {

    mission.logs.push({
      time: new Date().toISOString(),
      message
    });

    if (progress !== null) {
      mission.progress = progress;
    }

    return mission;

  }

}

module.exports = new Mission();
