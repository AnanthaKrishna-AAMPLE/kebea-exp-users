"use strict";

const { infoSchema, infoHandler, infoConfig } = require("./controller/info");
const {
  servicePingSchema,
  servicePingHandler,
  servicePingConfig,
} = require("./controller/servicePing");
const {
  mongoPingSchema,
  mongoPingHandler,
  mongoPingConfig,
} = require("./controller/mongoPing");
const {
  routeInfoSchema,
  routeInfoHandler,
  routeInfoConfig,
} = require("./controller/routeInfo");

module.exports = () => {
  return [
    {
      method: "GET",
      url: "/general/info",
      schema: infoSchema,
      handler: infoHandler,
      config: infoConfig,
    },
    {
      method: "GET",
      url: "/general/health/service",
      schema: servicePingSchema,
      handler: servicePingHandler,
      config: servicePingConfig,
    },
    {
      method: "GET",
      url: "/general/health/mongo",
      schema: mongoPingSchema,
      handler: mongoPingHandler,
      config: mongoPingConfig,
    },
    {
      method: "GET",
      url: "/general/routes",
      schema: routeInfoSchema,
      handler: routeInfoHandler,
      config: routeInfoConfig,
    },
  ];
};
