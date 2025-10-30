"use strict";

const { createPrivateKey, createPublicKey } = require("crypto");

const path = require("path");

require("dotenv-safe").config({ path: path.join(__dirname, "/../../.env") });

const {
  API_HOST,
  API_PORT,
  LOG_LEVEL,
  MONGO_MAX_POOL_SIZE,
  NODE_ENV: environment,
  MONGO_CONNECTION_STRING: mongoConnectionString,
  ALB_IP_CIDR: albIpCidr,
  LIST_OF_ISSUER_CLAIMS,
  LIST_OF_AUDIENCE_CLAIMS,
  PRIVATE_KEY,
  PUBLIC_KEY,
} = process.env;

const mongoMaxPoolSize = parseInt(MONGO_MAX_POOL_SIZE);

/*
 * Creating KeyObject using the keys
 * Node.js uses a KeyObject class to represent a symmetric or asymmetric key
 * jose uses this KeyObject to sign and verify JWT
 */
const privateKey = createPrivateKey(Buffer.from(PRIVATE_KEY, "base64"));
const publicKey = createPublicKey(Buffer.from(PUBLIC_KEY, "base64"));

/* Comma seperated values to an array */
const listOfIssuerClaims = LIST_OF_ISSUER_CLAIMS.split(",");
const listOfAudienceClaims = LIST_OF_AUDIENCE_CLAIMS.split(",");

/* Trailing commas causes '' as array element while splitting
 * Remove the empty string from array if trailing comma */
if (listOfIssuerClaims.includes("")) listOfIssuerClaims.pop();
if (listOfAudienceClaims.includes("")) listOfAudienceClaims.pop();

/* Environment Variables */
module.exports = {
  API_HOST,
  API_PORT,
  LOG_LEVEL,
  privateKey,
  publicKey,
  mongoMaxPoolSize,
  environment,
  mongoConnectionString,
  albIpCidr,
  listOfIssuerClaims,
  listOfAudienceClaims,
};
