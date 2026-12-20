const http = require('http');
const server = require('./router.js')
const port = 3000;

server.listen(port, () => {
  console.log(`Server running at port: ${port}`);
});