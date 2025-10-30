const {
  responseSerializer,
} = require("../../../utils/responseSerializationSchema");
const { VALIDATION_AND_VERIFICATION } = require("../../../utils/constants");

const { routeListForRouteInfo: routeList } = require("../../../app");

const routeInfoHandler = async (request, reply) => {
  //routeListForRouteInfo imported from app.js has all the route info
  const responseBody = {
    success: true,
    message: `All route information retrieved successfully`,
    data: { routeList },
  };
  reply.status(200).send(responseBody);
};

/*
      ################################# Validation & Serialization #################################
  */

const responseSerialization = {
  "2xx": responseSerializer("2xx", {
    type: "object",
    additionalProperties: false,
    properties: {
      routeList: {
        type: "array",
        items: {
          type: "object",
          properties: {
            url: { type: "string" },
            method: { type: "string" },
            authenticationExcludeFrom: { type: ["string", "null"] },
          },
        },
      },
    },
  }),
  "4xx": responseSerializer("4xx"),
  "5xx": responseSerializer("5xx"),
};

const routeInfoSchema = {
  response: responseSerialization,
};

const routeInfoConfig = {
  routeId: "routeInfo",
  authentication: {
    /* Exclude this route from validation and verifying JWT */
    excludeFrom: VALIDATION_AND_VERIFICATION,
  },
};

/*
      ###############################################################################################
  */
module.exports = {
  routeInfoConfig,
  routeInfoHandler,
  routeInfoSchema,
};
