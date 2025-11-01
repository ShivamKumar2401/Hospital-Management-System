import mongoose from 'mongoose'
const patdet = new mongoose.Schema({
    pname: String,
    pdob: String,
    gender: String,
    pdis: String, 
    page: String,
    pemail: String,
    pmobile: String,
})
const Patientschema=mongoose.model("patients",patdet)
export default Patientschema;