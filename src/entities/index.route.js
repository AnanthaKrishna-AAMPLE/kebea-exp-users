const fs = require("fs");
const path = require("path");

/*This array is used to store all route info which is later exported and used in routeInfo route*/

const v1RoutesMiddleware = (fastify, opts, next) => {
  const routePathList = fetchRoutesPath(__dirname);

  routePathList.forEach((routePath) => {
    const routeList = require(routePath)(fastify);
    routeList.map((route) => fastify.route(route));
  });

  next();
};

function fetchRoutesPath(dir, fileList = []) {
  fs.readdirSync(dir).forEach((file) => {
    const fileLocation = path.join(dir, file);
    if (fs.statSync(fileLocation).isDirectory()) {
      fetchRoutesPath(fileLocation, fileList);
    }

    if (file.endsWith(".route.v1.js")) {
      fileList.push(fileLocation);
    }
  });

  return fileList;
}

module.exports = {
  v1RoutesMiddleware,
};
