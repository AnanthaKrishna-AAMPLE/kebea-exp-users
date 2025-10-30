"use strict";

/* For all generic database errors */
class DatabaseError extends Error {
  constructor(errorObject) {
    super(errorObject.sourceMessage);

    this.statusCode = 500;
    this.type = "CUSTOM_ERROR";
    this.code = "AAMPLE_ERR_DATABASE";

    this.name = errorObject.name;
    this.userMessage = errorObject.userMessage;
    this.sourceMessage = errorObject.sourceMessage;

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, DatabaseError);
    }
  }
}

/* Error interface for all validation related error */
class ValidationError extends Error {
  constructor(errorObject) {
    super(errorObject.sourceMessage);

    this.statusCode = 400;
    this.type = "CUSTOM_ERROR";
    this.code = "AAMPLE_ERR_VALIDATION";

    this.name = errorObject.name;
    this.userMessage = errorObject.userMessage;
    this.sourceMessage = errorObject.sourceMessage;

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ValidationError);
    }
  }
}

/* This error represents where a particular entity/resource is not available (in DB, mostly)
 * NOTE: This is NOT used for incorrect endpoint (endpoint not found)
 */
class ResourceUnavailableError extends Error {
  constructor(errorObject) {
    super(errorObject.sourceMessage);

    this.statusCode = 404;
    this.type = "CUSTOM_ERROR";
    this.code = "AAMPLE_ERR_UNAVAILABLE_RESOURCE";

    this.name = "ResourceUnavailableError";
    this.userMessage = errorObject.userMessage;
    this.sourceMessage = errorObject.sourceMessage;

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ResourceUnavailableError);
    }
  }
}

/* Error interface for all authorization error */
class UnauthorizedError extends Error {
  constructor(errorObject) {
    super(errorObject.sourceMessage);

    this.statusCode = 401;
    this.type = "CUSTOM_ERROR";
    this.code = "AAMPLE_ERR_UNAUTHORIZED";

    this.name = "UnauthorizedError";
    this.userMessage = errorObject.userMessage;
    this.sourceMessage = errorObject.sourceMessage;

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, UnauthorizedError);
    }
  }
}

module.exports = {
  DatabaseError,
  ValidationError,
  ResourceUnavailableError,
  UnauthorizedError,
};
