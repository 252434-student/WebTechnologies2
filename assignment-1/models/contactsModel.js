let contacts = require('../data/contacts.json');
const { writeToFile } = require('../utils.js')
const  crypto  = require('crypto')

function findAll(){
    return new Promise((resolve, reject) => {
        resolve(contacts);
    });
}

function findById(id){
    return new Promise((resolve, reject) => {
        const contact = contacts.find((c) => c.id === id)
        resolve(contact)
    })
}

function create(contact){
    return new Promise((resolve, reject) => {
        let id = crypto.randomUUID()
        const newContact = {id, ...contact}
        contacts.push(newContact)
        writeToFile('./data/contacts.json', contacts)
        resolve(newContact)
    })
}

function update(id, contact){
    return new Promise((resolve, reject) => {
        const index = contacts.findIndex((c) => c.id === id)
        contacts[index] = {id, ...contact}
        writeToFile('./data/contacts.json', contacts)
        resolve(contacts[index])
    })
}

function remove(id){
    return new Promise((resolve, reject) => {
        contacts = contacts.filter((c) => c.id !== id)
        writeToFile('./data/contacts.json', contacts)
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