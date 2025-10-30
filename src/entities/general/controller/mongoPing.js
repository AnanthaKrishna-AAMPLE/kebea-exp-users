"use strict";

const {
  responseSerializer,
} = require("../../../utils/responseSerializationSchema");
const { checkHealthMongoDb } = require("../../../utils/mongo");
const { VALIDATION_AND_VERIFICATION } = require("../../../utils/constants");

exports.mongoPingHandler = async (request, reply) => {
  const { healthy } = await checkHealthMongoDb();
  const statusCode = healthy ? 204 : 500;

  reply
    .status(statusCode) // 204 indicates 'success'
    .send(); // but without any response body
};

/*
    ################################# Validation & Serialization #################################
*/

const responseSerialization = {
  "2xx": responseSerializer("2xx", {}), // {} -> as the body is empty

  "4xx": responseSerializer("4xx"),

  "5xx": responseSerializer("5xx"),
};

exports.mongoPingSchema = {
  response: responseSerialization,
};

exports.mongoPingConfig = {
  routeId: "mongoPing",
  authentication: {
    /* Exclude this route from validation and verifying JWT */
    excludeFrom: VALIDATION_AND_VERIFICATION,
  },
};

/*
    ###############################################################################################
*/
