"use strict";

let log, close;

module.exports = (fastify) => {
  if (fastify) {
    log = fastify.log;
    close = fastify.close;
  }

  return { log, close };
};
