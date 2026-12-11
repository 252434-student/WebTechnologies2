const { createServer } = require('node:http');

const server = createServer((req, res) => {
  console.log(req.method, req.url);
  if(req.url === "/"){
    statusCode = 200;
    res.end('Hello World');
  }
  else if(req.url === "/about"){
    statusCode = 200;
    res.end(JSON.stringify({"name":"Ali", "group":"SE-2537"}));
  }
  else if(req.url === "/time"){
    statusCode = 200;
    res.end(new Date().toString())
  }
  else{
    statusCode = 404;
    res.end("404, Not Found.")
  }
});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
