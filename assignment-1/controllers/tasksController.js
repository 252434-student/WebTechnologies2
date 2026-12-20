const Task = require('../models/tasksModel');
const { getPostData } = require('../utils')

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
        const body = await getPostData(req)

        const { id, title, status, deadline } = JSON.parse(body)

        const task = {
            id,
            title,
            status,
            deadline
        }

        const newTask = await Task.create(task)
        res.writeHead(201, {'Content-type': 'application/json'})
        return res.end(JSON.stringify(newTask))
    } catch (error){
        console.log(error)
    }
}

async function updateTask(req, res, id){
    try{
        const task = await Task.findById(id)
        
        if(!task){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Task not found'}))
        } else {
            const body = await getPostData(req)

            const { id, title, status, deadline } = JSON.parse(body)

            const taskData = {
                id: id || task.id,
                title: title || task.title,
                status: status || task.status,
                deadline: deadline || task.deadline
            }

            const updTask = await Task.update(id, taskData)
            res.writeHead(200, {'Content-type': 'application/json'})
            return res.end(JSON.stringify(updTask))
        }
    } catch (error){
        console.log(error)
    }
}

async function deleteTask(req, res, id){
    try{
        const task = await Task.findById(id)

        if(!task){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Task not found'}))
        } else {
            await Task.remove(id)
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: `Task ${id} removed`}))
        }
    } catch (error){
        console.log(error)
    }
}

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
}