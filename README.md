# AAMPLE Slim fastify boilerplate (REST API)

Fully functioning but slim boilerplate for node-fastify microservices

<br/>
<br/>
<br/>

## Requirements

- [Node v22+](https://nodejs.org/en/download/current/) or [Docker](https://github.com/docker/docker-install)
- [Yarn v4.5.1+](https://yarnpkg.com/getting-started/install)

<br/>
<br/>
<br/>

## Getting Started

Clone the repo, make it yours:

```bash
git clone https://gitlab.com/aample-backend/slim-bp.git

cd slim-bp
rm -rf .git
```

Initialize Yarn to its latest stable version

```
yarn set version stable
```

Append the contents of .yarnrc.yml.example to .yarnrc.yml

```
cat .yarnrc.yml.example >> .yarnrc.yml
```

Installing packages

```bash
yarn
```

Clean Up

```
README.md
Clear the contents and add relevant content for the your microservice

CHANGELOG.md
Reset the contents and set out to start from initial version
```

<br/>
<br/>
<br/>

## Pre-run Checklist

_package.json_

- _name_: Change the name package.json to the name of microservice (This will reflect in route prefix)
- _version_: Reset the version back to _0.1.0_ or whatever is suitable according to the current aample versioning convention followed
- _description_: Provide description for the microservice
- _author_: Should be a string if single person is involved in the development of the service. If multiple people are involved it must be a array of string
- _contributors_: Array containing people who collaborated with you on the project
- _keywords_: Update this array with appropriate keywords related to the service

_.env_
<br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
Create .env file from .env.example file template

- Run terminal command `cat .env.example >> .env` in the project root directory
- Assign appropriate values in `.env` file
  - Install openssl library. To check if already installed, run command `openssl version`
  - Run command `openssl genpkey -algorithm Ed25519 -out private.pem` to generate private key
  - Run command `openssl pkey -in private.pem -pubout > public.pem` to generate public key
  - Run command `cat private.pem | base64 -w0` to base64 encode the private key, copy the resultant string and assign to private key variable in `.env` file
  - Run command `cat public.pem | base64 -w0` to base64 encode the public key, copy the resultant string and assign to public key variable in `.env` file

_.nvmrc_

- nvm is a version manager for node.js, nvm allows you to quickly install and use different versions of node via the command line.
- [Install `nvm`](https://github.com/nvm-sh/nvm)
- `nvm use`: To use the node version specified in the .nvmrc file
- [Deep shell integration](https://github.com/nvm-sh/nvm) You can also deeply integrate into your shell and automatically invoke nvm when changing directories.
  <br/>
  <br/>
  <br/>

## Running the app

### Node

Development

```bash
yarn run dev
```

Development with prettified standard O/p of req/res logs (preferred during development) (Compatible for both windows and linux)

```bash
yarn run dev:pretty
```

Staging

```bash
yarn run stag
```

Production

```bash
yarn run prod
```

### Docker

(WIP)

<br/>
<br/>
<br/>

## Usage

### Adding entities (API Resources)

1. Create a folder in the entities directory with an appropriate name based on your resource (Eg., books, library, farmland, ...)
2. Add a route file, containing all routes in the format as done in the general entity
   IMPORTANT : Make sure the route file ends with '.route.v1.js' (otherwise the file would be ignored and your routes would be inaccessible)
3. Add model file (mongoose schema file)
   IMPORTANT : Make sure the model file ends with '.model.js' at the root of the entity folder you just created (at step 1)
4. Create a folder called 'controller'. This is the folder where all your route files would be present and make sure to export the route handler function(s) so that it can be used in the route file

### Adding Listeners

(WIP)

## Folder Structure

```bash
.
├── CHANGELOG.md
├── LICENSE
├── README.md
├── docs
│   ├── General
│   │   ├── _category_.json
│   │   ├── info.md
│   │   ├── mongoPing.md
│   │   ├── routeInfo.md
│   │   └── servicePing.md
│   ├── generic.md
│   └── template.md
├── package.json
├── src
│   ├── app.js
│   ├── entities
│   │   ├── general
│   │   │   ├── controller
│   │   │   │   ├── info.js
│   │   │   │   ├── mongoPing.js
│   │   │   │   ├── routeInfo.js
│   │   │   │   └── servicePing.js
│   │   │   └── general.route.v1.js
│   │   └── index.route.js
│   ├── index.js
│   └── utils
│       ├── ajvContext.js
│       ├── constants.js
│       ├── customErrorInterfaces.js
│       ├── envVars.js
│       ├── eventHandler.js
│       ├── fastifyGlobalContext.js
│       ├── functions.js
│       ├── generateDocs.js
│       ├── mongo.js
│       └── responseSerializationSchema.js
└── yarn.lock
```

## Dependency references

- [Commitizen](https://github.com/commitizen/cz-cli#readme)
- [Husky](https://typicode.github.io/husky)

<br/>
<br/>
<br/>

## ToDo

- [ ] API Docs
- [ ] CLI
- [ ] Explanation for dependencies used
