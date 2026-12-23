const Movie = require('../models/moviesModel');
const { getPostData } = require('../utils')

async function getMovies(req, res) {
    try{
        const movies = await Movie.findAll();

        res.writeHead(200, {'Content-type' : 'application/json'});
        res.end(JSON.stringify(movies));
    }
    catch (error){
        console.log(error);
    }
}

async function getMovie(req, res, id){
    try{
        const movie = await Movie.findById(id)

        if(!movie){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Movie not found'}))
        } else {
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify(movie))
        }
    } catch (error){
        console.log(error)
    }
}

async function createMovie(req, res){
    try{
        const body = await getPostData(req)

        const { title, genre, year } = JSON.parse(body)

        const movie = {
            title,
            genre,
            year
        }

        const newMovie = await Movie.create(movie)
        res.writeHead(201, {'Content-type': 'application/json'})
        return res.end(JSON.stringify(newMovie))
    } catch (error){
        console.log(error)
    }
}

async function updateMovie(req, res, id){
    try{
        const movie = await Movie.findById(id)
        
        if(!movie){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Movie not found'}))
        } else {
            const body = await getPostData(req)

            const { title, genre, year } = JSON.parse(body)

            const movieData = {
                title: title || movie.title,
                genre: genre || movie.genre,
                year: year || movie.year
            }

            const updMovie = await Movie.update(id, movieData)
            res.writeHead(200, {'Content-type': 'application/json'})
            return res.end(JSON.stringify(updMovie))
        }
    } catch (error){
        console.log(error)
    }
}

async function deleteMovie(req, res, id){
    try{
        const movie = await Movie.findById(id)

        if(!movie){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Movie not found'}))
        } else {
            await Movie.remove(id)
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: `Movie ${id} removed`}))
        }
    } catch (error){
        console.log(error)
    }
}

module.exports = {
    getMovies,
    getMovie,
    createMovie,
    updateMovie,
    deleteMovie
}