import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import Home from './Home.jsx'
import About from './About.jsx'
import ContactUs from './ContactUs.jsx'
import AddPatient from './AddPatient.jsx'
import Service from './Service.jsx'
import ManageEnquiry from './Admin/ManageEnquiry.jsx'
import ManagePatient from './Admin/ManagePatient.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<ContactUs/>}/>
      <Route path='/addpatient' element={<AddPatient/>}/>
      <Route path='/service' element={<Service/>}/>
      <Route path='/admin/enquiry' element={<ManageEnquiry/>}/>
      <Route path='/admin/patient' element={<ManagePatient/>}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
