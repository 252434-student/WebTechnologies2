const Contact = require('../models/contactsModel');
const { getPostData } = require('../utils')

async function getContacts(req, res) {
    try{
        const contacts = await Contact.findAll();

        res.writeHead(200, {'Content-type' : 'application/json'});
        res.end(JSON.stringify(contacts));
    }
    catch (error){
        console.log(error);
    }
}

async function getContact(req, res, id){
    try{
        const contact = await Contact.findById(id)

        if(!contact){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Contact not found'}))
        } else {
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify(task))
        }
    } catch (error){
        console.log(error)
    }
}

async function createContact(req, res){
    try{
        const body = await getPostData(req)

        const { name, email } = JSON.parse(body)

        const contact = {
            name,
            email
        }

        const newContact = await Contact.create(contact)
        res.writeHead(201, {'Content-type': 'application/json'})
        return res.end(JSON.stringify(newContact))
    } catch (error){
        console.log(error)
    }
}

async function updateContact(req, res, id){
    try{
        const contact = await Contact.findById(id)
        
        if(!contact){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Contact not found'}))
        } else {
            const body = await getPostData(req)

            const { name, email } = JSON.parse(body)

            const contactData = {
                name: name || contact.name,
                email: email || contact.email
            }

            const updContact = await Contact.update(id, contactData)
            res.writeHead(200, {'Content-type': 'application/json'})
            return res.end(JSON.stringify(updContact))
        }
    } catch (error){
        console.log(error)
    }
}

async function deleteContact(req, res, id){
    try{
        const contact = await Contact.findById(id)

        if(!contact){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Contact not found'}))
        } else {
            await Contact.remove(id)
            res.writeHead(204, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: `Contact ${id} removed`}))
        }
    } catch (error){
        console.log(error)
    }
}

module.exports = {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
}