const http = require('http')


const { getTasks, getTask, createTask, updateTask, deleteTask } = require('./controllers/tasksController')
const { getBooks, getBook, createBook, updateBook, deleteBook } = require('./controllers/booksController')
const { getMovies, getMovie, createMovie, updateMovie, deleteMovie } = require('./controllers/moviesController')
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('./controllers/productsController')
const { getContacts, getContact, createContact, updateContact, deleteContact } = require('./controllers/contactsController')


module.exports = http.createServer((req, res) => {
  //Tasks
  if(req.url === '/api/tasks' && req.method === 'GET'){
      getTasks(req, res);
  } else if(req.url.match(/\/api\/tasks\/([0-9]+)/) && req.method === 'GET'){
    const id = req.url.split('/')[3]
    getTask(req, res, id)
  } else if(req.url === '/api/tasks' && req.method === 'POST'){
    createTask(req, res)
  } else if(req.url.match(/\/api\/tasks\/([0-9]+)/) && (req.method === 'PUT' || req.method === 'PATCH')){
    const id = req.url.split('/')[3]
    updateTask(req, res, id)
  } else if(req.url.match(/\/api\/tasks\/([0-9]+)/) && req.method === 'DELETE'){
    const id = req.url.split('/')[3]
    deleteTask(req, res, id)
  } 

  //Books
  else if(req.url === '/api/books' && req.method === 'GET'){
      getBooks(req, res);
  } else if(req.url.match(/\/api\/books\/([0-9]+)/) && req.method === 'GET'){
    const id = req.url.split('/')[3]
    getBook(req, res, id)
  } else if(req.url === '/api/books' && req.method === 'POST'){
    createBook(req, res)
  } else if(req.url.match(/\/api\/books\/([0-9]+)/) && (req.method === 'PUT' || req.method === 'PATCH')){
    const id = req.url.split('/')[3]
    updateBook(req, res, id)
  } else if(req.url.match(/\/api\/books\/([0-9]+)/) && req.method === 'DELETE'){
    const id = req.url.split('/')[3]
    deleteBook(req, res, id)
  }

  //Movies
  else if(req.url === '/api/movies' && req.method === 'GET'){
      getMovies(req, res);
  } else if(req.url.match(/\/api\/movies\/([0-9]+)/) && req.method === 'GET'){
    const id = req.url.split('/')[3]
    getMovie(req, res, id)
  } else if(req.url === '/api/movies' && req.method === 'POST'){
    createMovie(req, res)
  } else if(req.url.match(/\/api\/movies\/([0-9]+)/) && (req.method === 'PUT' || req.method === 'PATCH')){
    const id = req.url.split('/')[3]
    updateMovie(req, res, id)
  } else if(req.url.match(/\/api\/movie\/([0-9]+)/) && req.method === 'DELETE'){
    const id = req.url.split('/')[3]
    deleteMovie(req, res, id)
  }

  //Products
  else if(req.url === '/api/products' && req.method === 'GET'){
      getProducts(req, res);
  } else if(req.url.match(/\/api\/products\/([0-9]+)/) && req.method === 'GET'){
    const id = req.url.split('/')[3]
    getProduct(req, res, id)
  } else if(req.url === '/api/product' && req.method === 'POST'){
    createProduct(req, res)
  } else if(req.url.match(/\/api\/products\/([0-9]+)/) && (req.method === 'PUT' || req.method === 'PATCH')){
    const id = req.url.split('/')[3]
    updateProduct(req, res, id)
  } else if(req.url.match(/\/api\/products\/([0-9]+)/) && req.method === 'DELETE'){
    const id = req.url.split('/')[3]
    deleteProduct(req, res, id)
  }

  //Contacts
  else if(req.url === '/api/contacts' && req.method === 'GET'){
      getContacts(req, res);
  } else if(req.url.match(/\/api\/contacts\/([0-9]+)/) && req.method === 'GET'){
    const id = req.url.split('/')[3]
    getContact(req, res, id)
  } else if(req.url === '/api/contacts' && req.method === 'POST'){
    createContact(req, res)
  } else if(req.url.match(/\/api\/contacts\/([0-9]+)/) && (req.method === 'PUT' || req.method === 'PATCH')){
    const id = req.url.split('/')[3]
    updateContact(req, res, id)
  } else if(req.url.match(/\/api\/contacts\/([0-9]+)/) && req.method === 'DELETE'){
    const id = req.url.split('/')[3]
    deleteContact(req, res, id)
  }

  else{
    res.writeHead(404, {'Content-type': 'application/json'})
    res.end(JSON.stringify({message: 'Route Not found'}))
  }
});