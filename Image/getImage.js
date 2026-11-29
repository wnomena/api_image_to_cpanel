const { error } = require("node:console")
const fs = require("node:fs")
const path = require("node:path")
module.exports = function (req,res)  {
    const ImageLink = path.join(__dirname,"./../file",req.params ? req.params.name : "undefined")
    console.log(ImageLink)
    if(fs.existsSync(ImageLink)) {
        try {
            console.log("mande")
            return res.sendFile(ImageLink)
        } catch (error) {
            return res.status(400).json({status : "ko", message: "Image not found"})
        }
    } else {
        
        return res.status(400).json({status : "ko", message: "Something went wrong, try later !"})
    }
}