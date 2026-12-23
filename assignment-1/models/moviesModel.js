let movies = require('../data/movies.json');
const { writeToFile } = require('../utils.js')
const  crypto  = require('crypto')

function findAll(){
    return new Promise((resolve, reject) => {
        resolve(movies);
    });
}

function findById(id){
    return new Promise((resolve, reject) => {
        const movie = movies.find((m) => m.id === id)
        resolve(movie)
    })
}

function create(movie){
    return new Promise((resolve, reject) => {
        let id = crypto.randomUUID()
        const newMovie = {id, ...movie}
        movies.push(newMovie)
        writeToFile('./data/movies.json', movies)
        resolve(newMovie)
    })
}

function update(id, movie){
    return new Promise((resolve, reject) => {
        const index = movies.findIndex((m) => m.id === id)
        movies[index] = {id, ...movie}
        writeToFile('./data/movies.json', movies)
        resolve(movies[index])
    })
}

function remove(id){
    return new Promise((resolve, reject) => {
        movies = movies.filter((m) => m.id !== id)
        writeToFile('./data/movies.json', movies)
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