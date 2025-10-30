"use strict";

const fs = require("fs");

const path = require("path");

const swagger = require("@fastify/swagger");

const { LOG_LEVEL } = require("./envVars");

const { v1RoutesMiddleware } = require("../entities/index.route");

const { randomUUID } = require("crypto");

const {
  name: serviceName,
  version,
  description,
} = require("../../package.json");

const ajv = require("./ajvContext");

const fastify = require("fastify")({
  ignoreTrailingSlash: true,
  logger: {
    level: LOG_LEVEL,
  },
  disableRequestLogging: true,
  genReqId: () => randomUUID,
});

(async () => {
  fastify.register(swagger, {
    openapi: {
      openapi: "3.0.3",
      info: {
        title: serviceName,
        description,
        version,
      },
      tags: [],
      consumes: ["application/json"],
      produces: ["application/json"],
      servers: [
        {
          url: "http://127.0.0.1:3000",
          description: "Localhost (Development only)",
        },
      ],
    },
  });

  fastify.setValidatorCompiler(({ schema, method, url, httpPart }) => {
    return ajv.compile(schema);
  });

  fastify.register(v1RoutesMiddleware, { prefix: `/${serviceName}/v1` });

  await fastify.ready();

  /* Generate docs.json file */
  const docs = await fastify.swagger();
  generateDocsFile(docs);

  process.exit();
})();

function generateDocsFile(docs) {
  try {
    const directoryPath = "documentation";

    /* Checks if path exists, if not then creates the directory path */
    if (!fs.existsSync(directoryPath)) {
      fs.mkdirSync(directoryPath, { recursive: true });
    }

    const filePath = path.join(directoryPath, "docs.json");
    fs.writeFileSync(filePath, JSON.stringify(docs, null, 4));
  } catch (error) {
    fastify.log.error(error);
    process.exit(-1);
  }
}

/*
 * Makes sure that the process doesn't shut down for uncaught errors
 * and logs them to for easier debugging.
 */
process.on("unhandledRejection", errorHandler);
process.on("uncaughtException", errorHandler);

function errorHandler(err) {
  fastify.log.error(err);
  process.exit(-1);
}
