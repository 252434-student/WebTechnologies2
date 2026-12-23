let books = require('../data/books.json');
const { writeToFile } = require('../utils.js')
const  crypto  = require('crypto')

function findAll(){
    return new Promise((resolve, reject) => {
        resolve(books);
    });
}

function findById(id){
    return new Promise((resolve, reject) => {
        const book = books.find((b) => b.id === id)
        resolve(book)
    })
}

function create(book){
    return new Promise((resolve, reject) => {
        let id = crypto.randomUUID()
        const newBook = {id, ...book}
        books.push(newBook)
        writeToFile('./data/books.json', books)
        resolve(newBook)
    })
}

function update(id, book){
    return new Promise((resolve, reject) => {
        const index = books.findIndex((b) => b.id === id)
        books[index] = {id, ...book}
        writeToFile('./data/books.json', books)
        resolve(books[index])
    })
}

function remove(id){
    return new Promise((resolve, reject) => {
        books = books.filter((b) => b.id !== id)
        writeToFile('./data/books.json', books)
        resolve()
    })
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
}