const Task = require('../models/tasksModel');

async function getTasks(req, res) {
    try{
        const tasks = await Task.findAll();

        res.writeHead(200, {'Content-type' : 'application/json'});
        res.end(JSON.stringify(tasks));
    }
    catch (error){
        console.log(error);
    }
}

async function getTask(req, res, id){
    try{
        const task = await Task.findById(id)

        if(!task){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Task not found'}))
        } else {
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify(task))
        }
    } catch (error){
        console.log(error)
    }
}

async function createTask(req, res){
    try{
        const task = {
            title: 'test task'
        }

        const newTask = Task.create(task)

        res.writeHead(201, {'Content-type': 'application/json'})
        return res.end(JSON.stringify(newTask))
    } catch (error){
        console.log(error)
    }
}

module.exports = {
    getTasks,
    getTask
}