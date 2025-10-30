const { shutdownMongoConnection } = require("./mongo");
const { environment, serviceName } = require("../utils/envVars");

const { log, close: closeFastify } = require("./fastifyGlobalContext")();

const signalHandler = () => {
  /*
   * Handle uncaught errors and log them
   * This also shuts down the program
   */
  process.on("unhandledRejection", uncaughtErrorHandler);
  process.on("uncaughtException", uncaughtErrorHandler);

  process.on("SIGINT", startGracefulShutdown);
  process.on("SIGTERM", startGracefulShutdown);

  process.on("exit", exitHandler);
};

/*
 * This function is invoked when the path of the incoming request does not match
 * any routes specified
 */
const notFoundHandler = (request, reply) => {
  const statusCode = 404;
  const responseBody = {
    success: false,
    message: "Resource not available. We are working on resolving it",
    error: {
      statusCode,
      stack: null,
      message: `Route ${request.method} ${request.url} was not found`,
      name: "EndpointNotFoundError",
      code: "AAMPLE_ERR_ENDPOINT_UNKNOWN",
      type: "CUSTOM_ERROR",
    },
  };

  /* Log the error */
  request.log.error(responseBody.error);

  /* Send the response */
  reply.status(statusCode).send(responseBody);
};

const defaultErrorHandler = (error, request, reply) => {
  let statusCode, responseBody;
  const success = false;
  const reqId = request.id;
  const stack = environment === "development" ? error.stack || null : null;
  const message = error.message;

  /* If the error is an AJV error */
  if (error.validation) {
    const errorMessagesArray = error.validation.map((each) => each.message);

    statusCode = 400;
    responseBody = {
      success,
      message: errorMessagesArray,
      error: {
        statusCode,
        stack: null,
        message,
        reqId,
        name: "ValidationError",
        code: "AAMPLE_ERR_VALIDATION",
        type: "CUSTOM_ERROR",
      },
    };
  } else if (!error.type) {
    /* If error type is undefined, which would be the case for un-categorized errors */
    statusCode = 500;
    responseBody = {
      success,
      message: "Looks like a Bug. We are working on resolving it",
      error: {
        statusCode,
        stack,
        message,
        reqId,
        name: error.name,
        code: "AAMPLE_ERR_UNKNOWN",
        type: "GENERAL_ERROR",
      },
    };
  } else {
    /* For all other type of errors, i.e,. errors which have been caught
           and categorized as one of custom errors
        */
    statusCode = error.statusCode || 400;
    responseBody = {
      success,
      message: error.userMessage,
      error: {
        statusCode,
        stack,
        message,
        reqId,
        name: error.name,
        code: error.code,
        type: error.type,
      },
    };
  }

  /* Log the error */
  request.log.error(responseBody.error);

  /* Send the response */
  reply.status(statusCode).send(responseBody);
};

// FIXME: errors are silently swallowed in the function
const responseHandler = async (request, reply) => {
  try {
    let responseTime = reply.elapsedTime.toFixed(2);
    responseTime = parseFloat(responseTime);

    /* Log for all except /health/* route,
     * as load balancer would keeping pinging (health checks) this endpoint
     * and would pollute the log space
     */
    if (request.url.includes("/general/health/")) {
      return;
    }

    const productionProperties = {
      // remoteHost: request.hostname,
      sourceIp: request.ip,
      clientIpList: request.ips || null,
      serviceName,
    };

    const logObject = {
      method: request.method,
      url: request.url,
      responseTime,
      statusCode: reply.statusCode,
      /* Non-dev properties */
      ...(environment !== "development" && productionProperties),
    };

    if (request.method === "OPTIONS") request.log.debug(logObject);
    else request.log.info(logObject);
  } catch (error) {
    throw new Error({ message: error.message, name: error.name });
  }
};

const uncaughtErrorHandler = (err) => {
  log.error("Uncaught error");
  log.error(err);
  startGracefulShutdown(-10);
  process.exit(-10);
};

/*
 * This function will be called when the NodeJS process
 * receives a signal to be terminated (manually or otherwise)
 * This makes sure that the mongo connection is terminated before the process exits
 */
const startGracefulShutdown = (signal) => {
  log.warn(`Received ${signal}. Shutdown sequence initiated ...`);

  /*
   * Gracefully close fastify connection
   * Upon success, new requests will not longer be accepted
   */
  log.warn("Fastify : SHUTDOWN_STARTED");
  try {
    closeFastify();

    // All outstanding requests have been resolved
    log.warn("Fastify : SHUTDOWN_SUCCESSFUL");
    shutdownMongoConnection();
  } catch (error) {
    log.error("Fastify : SHUTDOWN_FAILED");
    log.error(error);
  }
};

/*
 * This is called just before the termination of this module
 */
const exitHandler = (code) => {
  // shutdownMongoConnection(fastify);
  log.warn(`Code ${code}. Terminating service`);
};

module.exports = {
  signalHandler,
  notFoundHandler,
  defaultErrorHandler,
  responseHandler,
  uncaughtErrorHandler,
  exitHandler,
  startGracefulShutdown,
};
