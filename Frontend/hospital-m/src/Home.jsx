import React from 'react'
import Enquiry from './Common/Enquiry'
import Header from './Common/Header'
import Navbar from './Common/Navbar'
import Footer from './Common/Footer'
import Slider from './Slider'
import AddPatient from './AddPatient'
export default function Home() {
  return (
    <div>
      <Header/>
      <Navbar/>
      <Enquiry/>
      <Slider/>
      <Footer/>
    </div>
  )
}
