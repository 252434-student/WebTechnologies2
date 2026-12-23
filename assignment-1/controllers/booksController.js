const Book = require('../models/booksModel');
const { getPostData } = require('../utils')

async function getBooks(req, res) {
    try{
        const books = await Book.findAll();

        res.writeHead(200, {'Content-type' : 'application/json'});
        res.end(JSON.stringify(books));
    }
    catch (error){
        console.log(error);
    }
}

async function getBook(req, res, id){
    try{
        const book = await Book.findById(id)

        if(!book){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Book not found'}))
        } else {
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify(book))
        }
    } catch (error){
        console.log(error)
    }
}

async function createBook(req, res){
    try{
        const body = await getPostData(req)

        const { title, author, year } = JSON.parse(body)

        const book = {
            title,
            author,
            year
        }

        const newBook = await Book.create(book)
        res.writeHead(201, {'Content-type': 'application/json'})
        return res.end(JSON.stringify(newBook))
    } catch (error){
        console.log(error)
    }
}

async function updateBook(req, res, id){
    try{
        const book = await Book.findById(id)
        
        if(!book){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Book not found'}))
        } else {
            const body = await getPostData(req)

            const { id, title, author, year } = JSON.parse(body)

            const bookData = {
                id: id || book.id,
                title: title || book.title,
                author: author || book.author,
                year: year || book.year
            }

            const updBook = await Book.update(id, bookData)
            res.writeHead(200, {'Content-type': 'application/json'})
            return res.end(JSON.stringify(updBook))
        }
    } catch (error){
        console.log(error)
    }
}

async function deleteBook(req, res, id){
    try{
        const book = await Book.findById(id)

        if(!book){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Book not found'}))
        } else {
            await Book.remove(id)
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: `Book ${id} removed`}))
        }
    } catch (error){
        console.log(error)
    }
}

module.exports = {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook
}