let tasks = require('../data/tasks.json');
const { writeToFile } = require('../utils.js')
const  crypto  = require('crypto')

function findAll(){
    return new Promise((resolve, reject) => {
        resolve(tasks);
    });
}

function findById(id){
    return new Promise((resolve, reject) => {
        const task = tasks.find((t) => t.id === id)
        resolve(task)
    })
}

function create(task){
    return new Promise((resolve, reject) => {
        let id = crypto.randomUUID()
        const newTask = {id, ...task}
        tasks.push(newTask)
        writeToFile('./data/tasks.json', tasks)
        resolve(newTask)
    })
}

function update(id, task){
    return new Promise((resolve, reject) => {
        const index = tasks.findIndex((t) => t.id === id)
        tasks[index] = {id, ...task}
        writeToFile('./data/tasks.json', tasks)
        resolve(tasks[index])
    })
}

function remove(id){
    return new Promise((resolve, reject) => {
        tasks = tasks.filter((t) => t.id !== id)
        writeToFile('./data/tasks.json', tasks)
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