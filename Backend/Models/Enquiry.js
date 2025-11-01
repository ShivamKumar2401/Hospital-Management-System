import mongoose from 'mongoose'
const senq = new mongoose.Schema({
    name: String,
    email: String,
    mobile: String,
    msg: String
})
const enquiryschema=mongoose.model("enquiries",senq)
export default enquiryschema;