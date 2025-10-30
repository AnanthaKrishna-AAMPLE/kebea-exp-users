"use strict";

const {
  API_HOST,
  API_PORT,
  LOG_LEVEL,
  environment,
  albIpCidr,
} = require("./utils/envVars");

const { name: serviceName } = require("../package.json");

const { randomUUID } = require("crypto");

const fastify = require("fastify")({
  ignoreTrailingSlash: true,
  logger: {
    level: LOG_LEVEL,
  },
  disableRequestLogging: true,
  genReqId: randomUUID,
  trustProxy: albIpCidr || false,
});

require("./utils/fastifyGlobalContext")(fastify);

const { app } = require("./app");

(async () => {
  // register the app
  fastify.register(app);

  /* Start the server and print the details */
  await fastify.listen({ port: API_PORT, host: API_HOST });
  fastify.log.info(
    `'${serviceName}' listening in '${environment}' environment`
  );
  if (environment.toLowerCase() === "development") {
    console.log(fastify.printRoutes());
  }
})();
