"use strict";

const { v1RoutesMiddleware } = require("./entities/index.route");

const { dbService } = require("./utils/mongo");

const {
  signalHandler,
  notFoundHandler,
  defaultErrorHandler,
  responseHandler,
} = require("./utils/eventHandler");

const { name: serviceName } = require("../package.json");

const ajv = require("./utils/ajvContext");

const { preParsingHookHandler } = require("./utils/functions");

const routeListForRouteInfo = [];

const app = async function (fastify, opts) {
  signalHandler();

  fastify.setValidatorCompiler(({ schema, method, url, httpPart }) => {
    return ajv.compile(schema);
  });
  fastify.setNotFoundHandler({ onRequest: notFoundHandler });
  fastify.setErrorHandler(defaultErrorHandler);

  fastify.addHook("onResponse", responseHandler);
  fastify.addHook("preParsing", preParsingHookHandler);
  /* This is the part of code which populates the routeListForRouteInfo array, it takes method, URL and config 
      properties from each route and loads the same in to routeListForRouteInfo*/
  fastify.addHook("onRoute", (routeOptions) => {
    if (!["OPTIONS", "HEAD"].includes(routeOptions.method))
      routeListForRouteInfo.push({
        method: routeOptions.method,
        url: routeOptions.url,
        authenticationExcludeFrom:
          routeOptions.config.authentication?.excludeFrom || null,
      });
  });
  /*
   * Decorating request object with null properties to avoid mutating the request object after it has already been instantiated,
   * the JavaScript engine must deoptimize access to the request object, by using the decoration API this deoptimization is avoided
   */
  fastify.decorateRequest("user", null);

  /* Establish connection to DB */
  await dbService();

  /* Plugins */
  fastify.register(require("@fastify/cors"), {
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  });
  fastify.register(v1RoutesMiddleware, { prefix: `/${serviceName}/v1` });
};

module.exports = { app, routeListForRouteInfo };
