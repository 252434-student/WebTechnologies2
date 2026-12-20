const {readFile, writeFile} = require('fs').promises;

async function writeToFile(filename, content){
    try{
        await writeFile(filename, JSON.stringify(content, null, 2), 'utf8')
    }
    catch (error) {
        console.log("Writing error: ", error)
    }
}

function getPostData(req) {
    return new Promise((resolve, reject) => {
        try{
            let body = ''
            req.on('data', (chunk) => {
                body += chunk.toString()
            })
            req.on('end', () => {
                resolve(body)
            })
        }
        catch (error){
            console.log(error)
        }
    })
}

module.exports = {
    writeToFile,
    getPostData
}