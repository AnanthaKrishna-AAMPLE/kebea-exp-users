"use strict";

const {
  responseSerializer,
} = require("../../../utils/responseSerializationSchema");
const { VALIDATION_AND_VERIFICATION } = require("../../../utils/constants");

exports.servicePingHandler = async (request, reply) => {
  reply
    .status(204) // 204 indicates 'success'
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

exports.servicePingSchema = {
  response: responseSerialization,
};

exports.servicePingConfig = {
  routeId: "servicePing",
  authentication: {
    /* Exclude this route from validation and verifying JWT */
    excludeFrom: VALIDATION_AND_VERIFICATION,
  },
};

/*
    ###############################################################################################
*/
