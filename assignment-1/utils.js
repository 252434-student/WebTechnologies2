const {readFile, writeFile} = require('fs').promises;

async function writeToFile(filename, content){
    try{
        await writeFile(filename, JSON.stringify(content, null, 2), 'utf8')
    }
    catch (error) {
        console.log("Writing error: ", error)
    }
}

module.exports = {
    writeToFile
}