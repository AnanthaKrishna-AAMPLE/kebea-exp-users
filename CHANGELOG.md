# Fastify Boilerplate (Slim)

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## 5.1.3 (2025-05-21)

### Changed

- Updated dependencies

## 5.1.2 (2025-02-13)

### Changed

- Updated dependencies

## 5.1.1 (2024-11-18)

### Changed

- README.md file contents

## 5.1.0 (2024-11-14)

### Added

- Reinstated support for dotenv

## 5.0.1 (2024-11-14)

### Changed

- Options API method logs at debug level instead of info level

## 5.0.0 (2024-11-14)

### Changed

- Updated dependencies and it's related code [#133](https://github.com/aample/slim-bp/issues/133)

### Removed

- Support for node versions less than v22 (Breaking change)
- Support for yarn versions less than v4.5.1 (Breaking change)

## 4.1.9 (2023-09-27)

### Changed

- Changed comment syntax in front matter section of md files since front matter is parsed in yaml format [#131](https://github.com/aample/slim-bp/issues/131)

## 4.1.8 (2023-09-27)

### Fixed

- Fixed docusaurus build failing due to empty link in template.md file [#129](https://github.com/aample/slim-bp/issues/129)

## 4.1.7 (2023-07-20)

### Changed

- Changed the structure of template.md file in docs [#124](https://github.com/aample/slim-bp/issues/124)

## 4.1.6 (2023-07-21)

### Removed

- Removed 'sidebar_position' property in all md files inside docs [#121](https://github.com/aample/slim-bp/issues/121)

## 4.1.5 (2023-07-20)

### Added

- Added `.nvmrc` file which will be use by node version manager(nvm) [#119](https://github.com/aample/slim-bp/issues/119)

## 4.1.4 (2023-07-19)

### Removed

- Removed [standard] dependency [#122](https://github.com/aample/slim-bp/issues/122)

## 4.1.3 (2023-07-19)

### Fixed

- Fixed a bug where route information for every route was being logged every time the server is started [#123](https://github.com/aample/slim-bp/issues/123)

## 4.1.2 (2023-07-03)

### Removed

- Removed `dotenv-safe` dependency and it's related code since loading of environment variables will happen via `direnv`'s `.envrc` file with doppler commands [#117](https://github.com/aample/slim-bp/issues/117)

## 4.1.1 (2023-06-29)

### Added

- Added instructions for using `direnv`'s `.envrc` file to load environment variables from doppler secrets. Added `.envrc.example` file for reference [#114](https://github.com/aample/slim-bp/issues/114)

## 4.1.0 (2023-06-27)

### Added

- Added docusaurus markdown docs for general entity API endpoints and a template doc [#103](https://github.com/aample/slim-bp/issues/103)

# 4.0.0 (2023-06-27)

## Changed

- Changed the name of the route that was used to fetch details about all routes from "routesListInfo" to "routes" [#111](https://github.com/aample/slim-bp/issues/111)

## 3.0.3 (2023-06-26)

## Fixed

- Fixed an issue where routeListInfo was not returning the full route URL [#109](https://github.com/aample/slim-bp/issues/109)

## 3.0.2 (2023-06-23)

### Added

- Added github issue templates [#107](https://github.com/aample/slim-bp/issues/107)

## 3.0.1 (2023-06-22)

### Removed

- Removed all gitlab related files as we have made transition from gitlab to github [#102](https://github.com/aample/slim-bp/issues/102)

## 3.0.0 (2023-06-16)

### Changed

- Changed the routing system such that the general routes are also versioned [#100](https://github.com/aample/slim-bp/issues/100)

## 2.1.5 (2023-06-09)

### Fixed

- Fixed changelog heading level inconsistencies [#98](https://github.com/aample/slim-bp/issues/98)

## 2.1.4 (2023-06-09)

### Fixed

- Fixed bug where yarn `postinstall` script was not installing husky git hooks for non production environments [#96](https://github.com/aample/slim-bp/issues/96)

## 2.1.3 (2023-06-09)

### Changed

- Updated dependencies [#94](https://github.com/aample/slim-bp/issues/94)

## 2.1.2 (2023-05-30)

### Fixed

- Fixed an issue where Request#context was being used which will be removed in fastify@5. Now we are using Request#routeConfig [#89](https://github.com/aample/slim-bp/issues/89)

## 2.1.1 (2023-05-29)

### Fixed

- Fixed an issue where 'routeListForRouteInfo' array which contains information about all routes was not exported [#91](https://github.com/aample/slim-bp/issues/91)

## 2.1.0 (2023-05-11)

### Added

- Added a new general route named 'routeInfo' which is used to retrieve information about all routes [#87](https://github.com/aample/slim-bp/issues/87)

## 2.0.8 (2023-05-11)

### Changed

- Changed yarn initialization version from 'latest' to 'stable' [#85](https://github.com/aample/slim-bp/issues/85)

## 2.0.7 (2023-05-09)

### Changed

- Changed the required node version to 18+ and required yarn version to 3.5.0+ in README.md [#84](https://github.com/aample/slim-bp/issues/84)

## 2.0.6 (2023-05-09)

### Added

- Added "Anantha Krishna" into contributor's list inside package.json [#81](https://github.com/aample/slim-bp/issues/81)

## 2.0.5 (2023-04-17)

### Fixed

- Fixed the issue in error handling where the name property was not being passed in the error object of a custom thrown error [#69](https://github.com/aample/slim-bp/issues/69)

## 2.0.4 (2023-04-17)

### Changed

- Changed the process of validating and verifying access token from onRequestHook to preParsingHook [#70](https://github.com/aample/slim-bp/issues/70)

## 2.0.3 (2023-04-17)

### Changed

- Changed the property name "exclusionType" to "excludeFrom" inside the authentication object of route configs branch [#71](https://github.com/aample/slim-bp/issues/71)

## 2.0.2 (2023-04-14)

### Removed

- Removed OPA dependency [#68](https://github.com/aample/slim-bp/issues/68)

## 2.0.1 (2023-04-14)

### Changed

- Changed code format to default prettier format [#75](https://github.com/aample/slim-bp/issues/75)

## 2.0.0 (2022-12-05)

### Changed

- Updated minimum node version requirement to 18 [#33](https://gitlab.com/aample-backend/slim-bp/-/issues/33)

### Removed

- Removed support for node version less than 18

## 1.16.11 (2022-07-19)

### Changed

- Updated minimum node version requirement to 16 [#30](https://gitlab.com/aample-backend/slim-bp/-/issues/30)

### Removed

- Removed support for node version less than 16

## 0.16.11 (2022-07-18)

### Changed

- Integrated commitzen and commitlint via husky git hooks [#28](https://gitlab.com/aample-backend/slim-bp/-/issues/28)

## 0.15.11 (2022-07-13)

### Changed

- Upgraded to yarn berry with Plug'n'Play feature [#29](https://gitlab.com/aample-backend/slim-bp/-/issues/29)

## 0.14.11 (2022-07-11)

### Changed

- Changed the format of whole project to standardjs format [#27](https://gitlab.com/aample-backend/slim-bp/-/issues/27)

## 0.14.10 (2022-06-20)

### Changed

- Added script to generate swagger/OAS documentation [#26](https://gitlab.com/aample-backend/slim-bp/-/issues/26)

## 0.14.9 (2022-06-15)

### Changed

- Updated directory structure in readme [#23](https://gitlab.com/aample-backend/slim-bp/-/issues/23)

## 0.14.8 (2022-06-06)

### Changed

- AJV validation error messages are returned as array [#20](https://gitlab.com/aample-backend/slim-bp/-/issues/20)

## 0.14.7 (2022-06-10)

### Changed

- Upgraded dependencies [#25](https://gitlab.com/aample-backend/slim-bp/-/issues/25)

## 0.14.6 (2022-06-07)

### Changed

- Updated minimum requirements for node in readme file [#21](https://gitlab.com/aample-backend/slim-bp/-/issues/21)

## 0.14.5 (2022-06-03)

### Changed

- Changed gitignore file where all .env files except .env.example will be ignored [#24](https://gitlab.com/aample-backend/slim-bp/-/issues/24)

## 0.14.4 (2021-12-24)

### Changed

- Validation and verification of access token happens at onRequestHook, validation/verification can be excluded by adding the exclusionType in authentication object inside route's config object [#19](https://gitlab.com/aample-backend/slim-bp/-/issues/19)

## 0.13.4 (2021-12-08)

### Added

- re2 dependency

### Changed

- Configured ajv to use re2 regex engine instead of default node regex engine via ajv options [#18](https://gitlab.com/aample-backend/slim-bp/-/issues/18)

## 0.12.4 (2021-11-27)

### Added

- Added routeId to fastify's config object for general routes [#15](https://gitlab.com/aample-backend/slim-bp/-/issues/15)

## 0.11.4 (2021-11-27)

### Changed

- default statusCode 400 in error handler to avoid uncaught exception if any AAMPLE categorized errors don't have statusCode [#14](https://gitlab.com/aample-backend/slim-bp/-/issues/14)

## 0.11.3 (2021-11-27)

### Added

- added dependency jose, use jose-node-cjs-runtime while requiring this module [#17](https://gitlab.com/aample-backend/slim-bp/-/issues/17)

## 0.10.3 (2021-11-24)

### Added

- Updated packages to latest version [#16](https://gitlab.com/aample-backend/slim-bp/-/issues/16)

## 0.9.3 (2021-11-11)

- Updated packages to latest version [#12](https://gitlab.com/aample-backend/slim-bp/-/issues/12)

## 0.8.3 (2021-11-04)

### Added

- Added environment variable for mongo connection maxPoolSize, this environment variable is passed to the connect function. [#13](https://gitlab.com/aample-backend/slim-bp/-/issues/13)

## 0.7.3 (2021-09-22)

### Changed

- Replaced uuid dependency with faster uuid generating function randomUUID of crypto module [#11](https://gitlab.com/aample-backend/slim-bp/-/issues/11)

### Removed

- Removed uuid dependency

## 0.6.3 (2021-09-20)

- Updated the maximum node engine version to 16 [#10](https://gitlab.com/aample-backend/slim-bp/-/issues/10)

## 0.5.3 (2021-09-17)

- Updated packages to latest version

## 0.4.3 (2021-08-31)

### Fixed

- Fixed the missing headers prefix removal of ajv-errors and updated the CHANGELOG.md for the gitlab issue 7 [#8](https://gitlab.com/aample-backend/slim-bp/-/issues/8)

## 0.4.2 (2021-08-24)

### Fixed

- Fixed the issue of passing around fastify instance for the purpose of logging [#7](https://gitlab.com/aample-backend/slim-bp/-/issues/7)

## 0.4.1 (2021-07-23)

### Fixed

- Removed prefixing of custom error messages in query, params and body schema errors of ajv-errors [#6](https://gitlab.com/aample-backend/slim-bp/-/issues/6)

## 0.4.0 (2021-07-21)

### Added

- Added dev-dependancy for jest testing framework

### Changed

- Refactored index.js in the form suitable for jest testing, all application code is in app.js and server bootstrapping code is in index.js [#5](https://gitlab.com/aample-backend/slim-bp/-/issues/5)

## 0.3.0 (2021-07-21)

- Upgraded AJV to v8 along with it's plugins to their respective latest version [#4](https://gitlab.com/aample-backend/slim-bp/-/issues/4)
- All AJV options are passed at AJV instance creation instead of passing at fastify instance creation

## 0.2.0 (2021-07-20)

- Updated packages to latest version

## 0.1.0 (2021-01-15)

- Initial Release

How is this different from the boilerplate at other project?

- Added intercepts to process SIGINT and SIGTERM signals
- Log X-forwarded IPs sitting behind a trusted load balancer

---

- Scripts are now compatible for both windows and linux (ie., you can use the npm run same commands)
- All /general routes are now version-free (does not start with /v1)
- 'name' given in the 'package.json' is what will be used as the service-name-prefix in all routes
- Updated packages to latest version
- Updated CHANGELOG.md to reflect differences between boilerplate (at other repo) and this repo
- Updated README.md with slim-v1 details

---

- Removed the entities book and library
- Removed 'yarn.lock'
- Removed postman collection
- Removed devops config files (docker-compose, Dockerfile, ...)
