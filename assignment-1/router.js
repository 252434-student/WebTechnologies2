const http = require('http')


const { getTasks, getTask } = require('./controllers/tasksController')


module.exports = http.createServer((req, res) => {
  if(req.url === '/api/tasks' && req.method === 'GET'){
      getTasks(req, res);
  } else if(req.url.match(/\/api\/tasks\/([0-9]+)/) && req.method === 'GET'){
    const id = req.url.split('/')[3]
    getTask(req, res, id)
  } else if(req.url === '/api/tasks' && req.method === 'POST'){
    createTask(req, res)
  }
   else{
    res.writeHead(404, {'Content-type': 'application/json'})
    res.end(JSON.stringify({message: 'Route Not found'}))
  }
});