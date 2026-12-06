let multer = require("multer")
const date = new Date()
const storage = multer.diskStorage({
    destination : function (req,file,cb) {
        cb(null,"./file")
    },
    filename : function(req,file,cb) {

        const filename_will = req.body.name
        cb(null,filename_will)
    }
})

module.exports = multer({storage: storage}).array("image")