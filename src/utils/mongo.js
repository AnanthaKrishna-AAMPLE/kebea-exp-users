"use strict";

const mongoose = require("mongoose");

const { mongoConnectionString, mongoMaxPoolSize } = require("./envVars");

const { log } = require("./fastifyGlobalContext")();

async function dbService() {
  try {
    /* Fired when Mongoose is disconnected from mongodb server */
    mongoose.connection.on("disconnected", () => {
      log.warn("Mongodb disconnected !!");
    });

    /* Fired when mongoose reconnects, after losing connection to mongodb server */
    mongoose.connection.on("reconnected", () => {
      log.warn("Mongodb reconnected");
    });

    /* Connect to mongodb */
    await mongoose.connect(mongoConnectionString, {
      maxPoolSize: mongoMaxPoolSize,
    });
    log.info("Mongodb Connected");
  } catch (error) {
    /* Print and exit if failed to connect */
    log.fatal("Mongodb connection failed");
    log.fatal(error);
    process.exit(-5);
  }
}

/* Called when service is shutting down from SIGINT, or other similar signals */
const shutdownMongoConnection = () => {
  // Gracefully close the MongoDB connection(s)
  log.warn("Mongoose : SHUTDOWN_STARTED");

  try {
    mongoose.connection.close();
    log.warn("Mongoose : SHUTDOWN_SUCCESSFUL");
  } catch (error) {
    log.error("Mongoose : SHUTDOWN_FAILED");
    log.error(error);
  }
};

async function checkHealthMongoDb() {
  if (mongoose && mongoose.connection && mongoose.connection.readyState) {
    return { healthy: true };
  }

  /* Request new connection before leaving,
   * so next time health check will have a ready connection.
   * Note that this happens in background
   */
  dbService();

  /* Returns false indicating connection to mongo server is not active */
  return { healthy: false };
}

module.exports = { dbService, checkHealthMongoDb, shutdownMongoConnection };
