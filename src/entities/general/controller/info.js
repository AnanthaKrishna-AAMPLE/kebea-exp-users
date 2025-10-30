"use strict";

const git = require("git-rev-sync");

const { environment } = require("../../../utils/envVars");
const {
  version: serviceVersion,
  name: serviceName,
} = require("../../../../package.json");
const {
  responseSerializer,
} = require("../../../utils/responseSerializationSchema");

const { VALIDATION_AND_VERIFICATION } = require("../../../utils/constants");

const currentBranch = git.branch();
const latestHashShort = git.short(null, 8);
const latestCommitDate = new Date(git.date()).toLocaleString(undefined, {
  timeZone: "Asia/Kolkata",
  hour12: false,
  dateStyle: "full",
  timeStyle: "long",
});

exports.infoHandler = async (request, reply) => {
  const responseBody = {
    success: true,
    message: `${serviceName}. Up and running`,
    data: {
      serviceName,
      serviceVersion,
      git: {
        currentBranch,
        latestHashShort,
        latestCommitDate,
      },
      environment,
    },
  };
  reply.status(200).send(responseBody);
};

/*
    ################################# Validation & Serialization #################################
*/

const responseSerialization = {
  "2xx": responseSerializer("2xx", {
    type: "object",
    properties: {
      serviceName: { type: "string" },
      serviceVersion: { type: "string" },
      git: {
        type: "object",
        properties: {
          currentBranch: { type: "string" },
          latestHashShort: { type: "string" },
          latestCommitDate: { type: "string" },
        },
      },
      environment: { type: "string" },
    },
  }),

  "4xx": responseSerializer("4xx"),

  "5xx": responseSerializer("5xx"),
};

exports.infoSchema = {
  response: responseSerialization,
};

exports.infoConfig = {
  routeId: "info",
  authentication: {
    /* Exclude this route from validation and verifying JWT */
    excludeFrom: VALIDATION_AND_VERIFICATION,
  },
};

/*
    ###############################################################################################
*/
