const Product = require('../models/productsModel');
const { getPostData } = require('../utils')

async function getProducts(req, res) {
    try{
        const products = await Product.findAll();

        res.writeHead(200, {'Content-type' : 'application/json'});
        res.end(JSON.stringify(products));
    }
    catch (error){
        console.log(error);
    }
}

async function getProduct(req, res, id){
    try{
        const product = await Product.findById(id)

        if(!product){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Product not found'}))
        } else {
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify(product))
        }
    } catch (error){
        console.log(error)
    }
}

async function createProduct(req, res){
    try{
        const body = await getPostData(req)

        const { name, category, price } = JSON.parse(body)

        const product = {
            name,
            category,
            price
        }

        const newProduct = await Product.create(product)
        res.writeHead(201, {'Content-type': 'application/json'})
        return res.end(JSON.stringify(newProduct))
    } catch (error){
        console.log(error)
    }
}

async function updateProduct(req, res, id){
    try{
        const product = await Product.findById(id)
        
        if(!product){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Product not found'}))
        } else {
            const body = await getPostData(req)

            const { name, category, price } = JSON.parse(body)

            const productData = {
                name: name || product.name,
                category: category || product.status,
                price: price || product.price
            }

            const updProduct = await Product.update(id, productData)
            res.writeHead(200, {'Content-type': 'application/json'})
            return res.end(JSON.stringify(updProduct))
        }
    } catch (error){
        console.log(error)
    }
}

async function deleteProduct(req, res, id){
    try{
        const product = await Product.findById(id)

        if(!product){
            res.writeHead(404, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: 'Product not found'}))
        } else {
            await Product.remove(id)
            res.writeHead(200, {'Content-type': 'application/json'})
            res.end(JSON.stringify({message: `Product ${id} removed`}))
        }
    } catch (error){
        console.log(error)
    }
}

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
}