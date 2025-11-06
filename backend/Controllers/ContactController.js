const contact =require("../Models/contact");
class ContectController{
    add=async (req,res)=>{
        const newContact = await contact.create(req.body);
        res.json({"status":true,message:'Success'});
    }
}
module.exports = ContectController;