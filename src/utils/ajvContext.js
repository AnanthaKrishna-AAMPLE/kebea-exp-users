const RE2 = require("re2");

/* Custom ajv instance */
const Ajv = require("ajv");
const ajv = new Ajv({
  /*
   * Ajv uses node regex engine, but the in-built node regex engine is susceptible for ReDOS attacks
   * Ajv has a feature to use third-party regex engine
   */
  code: {
    regExp: RE2,
  },
  /* The fastify defaults (if needed) */
  removeAdditional: true,
  useDefaults: true,
  coerceTypes: true,
  allErrors: true,
  /* Any other options */
});
require("ajv-keywords")(ajv, ["transform"]);
require("ajv-errors")(ajv);
require("ajv-formats")(ajv);

module.exports = ajv;
