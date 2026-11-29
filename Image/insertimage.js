
module.exports = async function(req,res) {
    const filename = req.files
    console.log(req.files)
    if(!filename) {
        return res.status(400).json({status : "ko", message : "Something went wrong, try later !"})        
    } else {
        console.log("mande")
        return res.json({status : "ok", message : "Image added successfully", list : [...filename.map(file => file.filename)]})
    }
}
