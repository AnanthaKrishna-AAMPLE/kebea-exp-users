const { jwtVerify } = require("jose-node-cjs-runtime");

const {
  publicKey,
  listOfIssuerClaims,
  listOfAudienceClaims,
} = require("./envVars");

const {
  ValidationError,
  UnauthorizedError,
} = require("../utils/customErrorInterfaces");

const {
  VALIDATION_AND_VERIFICATION,
  VERIFICATION,
} = require("../utils/constants");

const ajv = require("./ajvContext");

/* Ajv access token Schema */
const authorizationSchema = {
  type: "string",
  transform: ["trim"],
  pattern: "^Bearer ([\\w=]+)\\.([\\w=]+)\\.([\\w+\\-\\/=]+)$",
  errorMessage: {
    type: "Authorization bearer access token must be string",
    pattern: "Authorization bearer access token format invalid",
  },
};

/* Ajv validator */
const validateAuthorizationAccessToken = ajv.compile(authorizationSchema);

/* preParsingHookHandler validates the access token, verifies the token and
 * stores the payload of access token in the user property of request object */
const preParsingHookHandler = async (request, reply) => {
  /* Skip validation and verification of the access token if the excludeFrom property with the constant validationAndVerification */
  if (
    request.routeOptions?.config?.authentication?.excludeFrom ===
    VALIDATION_AND_VERIFICATION
  ) {
    return;
  }

  const accessToken = request.headers.authorization;

  /* Validate the token */
  const isValid = validateAuthorizationAccessToken(accessToken);

  if (!isValid) {
    /* If the token is malformed, multiple error messages are combined into single error message and validation error is thrown */
    const errorMessages = [];
    for (const error of validateAuthorizationAccessToken.errors) {
      errorMessages.push(error.message);
    }
    const singleErrorMessage = errorMessages.join(",");
    throw new ValidationError({
      name: "ValidationError",
      userMessage: singleErrorMessage,
      sourceMessage: singleErrorMessage,
    });
  }

  /* Skip verification of the access token if the excludeFrom property with the constant verification */
  if (request.routeConfig?.authentication?.excludeFrom === VERIFICATION) {
    return;
  }

  /* Remove the `Bearer` from the accessToken */
  const token = accessToken.split(" ")[1];
  const decodedJWT = await jwtVerify(token, publicKey, {
    /* Claim set validation, validates the claims in the access token payload to be one of the values specified */
    issuer: listOfIssuerClaims,
    audience: listOfAudienceClaims,
  }).catch((error) => {
    request.log.error(error);
    throw new UnauthorizedError({
      userMessage: "You are not authorized",
      sourceMessage: "Unauthorized",
    });
  });

  /* Storing the payload in user property of request object */
  request.user = decodedJWT.payload;
};

module.exports = {
  preParsingHookHandler,
};
