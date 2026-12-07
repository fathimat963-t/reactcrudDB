const jsonserver = require("json-server");
// importinstalled json server  json server

const server = jsonserver.create();
// Returns an Express server creates a server using json server

server.use(jsonserver.defaults());
// Returns middlewares used by JSON Server.\
// middlewares - json parsing.. , securites..

const route = jsonserver.router("db.json");
// tells datas to be stored
// Either a path to a json file (e.g. 'db.json') or an object in memory.

server.use(route);
// server uses route

server.listen(3000, () => {
  console.log("server is runing in port", 3000);
});