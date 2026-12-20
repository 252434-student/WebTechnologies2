import {readFile, writeFile} from "node:fs/promises";
const tasks = await JSON.parse(readFile("tasks.json", "utf8"));
const { writeToFile } = require('../utils.js')

function findAll(){
    return new Promise((resolve, reject) => {
        resolve(tasks);
    });
}

function findById(){
    return new Promise((resolve, reject) => {
        const task = tasks.find((t) => t.id === id)
        resolve(task)
    })
}

function create(task){
    return new Promise((resolve, reject) => {
        const newTask = {...task}
        tasks.push(newTask)
        writeToFile('./data/tasks.json')
    })
}

module.exports = {
    findAll,
    findById
}