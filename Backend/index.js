import express, { response } from 'express'
import mongoose from 'mongoose';
import cors from 'cors'
import enquiryschema from './Models/Enquiry.js';
import Patientschema from './Models/Addpatient.js';
const app = express();
app.use(cors())
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/HospitalM")
//add enquiry
app.post("/addenquiry",(req,res)=>{
    enquiryschema.create(req.body).then(response=>res.json(response)).catch(err=>res.json(err))
})
//add patient
app.post("/addpatient",(req,res)=>{
    Patientschema.create(req.body).then(response=>res.json(response)).catch(err=>res.json(err))
})
//to show all enquiry
app.get("/allenquiry",(req,res)=>{
    enquiryschema.find().then(response=>res.json(response)).catch(err=>res.json(err))
})
//to show all patient
app.get("/showpatient",(req,res)=>{
    Patientschema.find().then(response=>res.json(response)).catch(err=>res.json(err))
})
const port = 5050
app.listen(port,()=>{
    console.log(`Server started on port:${port}`);
})
