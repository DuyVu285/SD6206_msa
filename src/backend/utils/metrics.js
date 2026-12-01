const { Histogram, Registry, collectDefaultMetrics } = require("prom-client");

module.exports = function addMetrics(app) {
  const registry = new Registry();
  collectDefaultMetrics({ register: registry });

  const requestDuration = new Histogram({
    name: "todo_http_request_duration_seconds",
    help: "Duration of todo API requests in seconds",
    labelNames: ["method", "status_code"],
    registers: [registry],
  });

  app.use("/api", (req, res, next) => {
    const stopTimer = requestDuration.startTimer({ method: req.method });
    res.once("finish", () => stopTimer({ status_code: String(res.statusCode) }));
    next();
  });

  app.get("/metrics", async (_req, res, next) => {
    try {
      res.set("Content-Type", registry.contentType);
      res.send(await registry.metrics());
    } catch (error) {
      next(error);
    }
  });
};
