import React from 'react'
import Header from './Common/Header'
import Footer from './Common/Footer'
import Navbar from './Common/Navbar'
import h1 from './assets/Hospital1.jpg'
export default function AboutUs() {
  return (
    <div>
      <Header/>
      <Navbar/>
    <div className="container my-5">
      <h2 className="text-center mb-4 text-primary">About Nexcure Hospital</h2>
      <div className="row align-items-start">
        {/* Text Content */}
        <div className="col-md-6 mb-4 mb-md-0">
          <p className="lead">
            <strong>Nexcure Hospital</strong> is a state-of-the-art multispecialty hospital dedicated to delivering comprehensive and compassionate healthcare services to individuals and families. With a focus on excellence, innovation, and integrity, we serve patients with care that goes beyond medicine.
          </p>

          <h5 className="mt-4 text-primary">🏥 Our Vision</h5>
          <p>
            To be a trusted leader in providing accessible, affordable, and high-quality healthcare that transforms lives and strengthens communities.
          </p>

          <h5 className="mt-4 text-primary">🎯 Our Mission</h5>
          <p>
            At Nexcure Hospital, our mission is to treat every patient with dignity, respect, and empathy while combining medical expertise with cutting-edge technology to deliver world-class healthcare outcomes.
          </p>

          <h5 className="mt-4 text-primary">💡 Advanced Facilities</h5>
          <ul>
            <li>24/7 Emergency & Trauma Care</li>
            <li>Fully Equipped ICU & Operation Theatres</li>
            <li>Radiology & Diagnostic Labs</li>
            <li>Pharmacy, Cafeteria, and Patient Counseling Centers</li>
            <li>Online Appointment & Patient Management System</li>
          </ul>

          <h5 className="mt-4 text-primary">🧬 Specialties</h5>
          <p>
            We offer expert care across multiple departments, including Cardiology, Neurology, Orthopedics, Pediatrics, General Surgery, Oncology, and Women’s Health. Each department is staffed by experienced doctors and equipped with modern medical technology.
          </p>
        </div>

        {/* Image or Side Panel */}
        <div className="col-md-6">
          <img
            src={h1}
            alt="Hospital building"
            className="img-fluid rounded shadow mb-4"
          />

          <h5 className="text-primary">🛡️ Accreditation & Trust</h5>
          <p>
            Nexcure Hospital is NABH-accredited and ISO-certified, reflecting our commitment to global standards of care, safety, and service quality.
          </p>

          <h5 className="mt-4 text-primary">❤️ Patient-Centered Care</h5>
          <p>
            We prioritize patient satisfaction, involving them in decision-making and ensuring a transparent, ethical, and empathetic healthcare journey.
          </p>

          <h5 className="mt-4 text-primary">🔬 Innovation & Research</h5>
          <p>
            We continually invest in the latest medical technologies and research-driven practices, ensuring our patients benefit from the best available treatments.
          </p>

          <h5 className="mt-4 text-primary">🌐 Connected Care</h5>
          <p>
            With digital health records, remote consultations, and a dedicated mobile app, Nexcure offers seamless healthcare experiences to patients both onsite and online.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
    </div>
  )
}
