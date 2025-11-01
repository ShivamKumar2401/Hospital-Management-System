import React from 'react'
import Header from './Common/Header'
import Navbar from './Common/Navbar'
import Footer from './Common/Footer'

export default function Services() {
  const services = [
    {
      title: "Emergency Care",
      description: "24/7 emergency and trauma services with advanced life-saving equipment and trained staff.",
      icon: "🆘",
    },
    {
      title: "Cardiology",
      description: "Advanced cardiac diagnostics, interventions, and post-operative care by expert cardiologists.",
      icon: "❤️",
    },
    {
      title: "Orthopedics",
      description: "Comprehensive bone and joint care including fractures, joint replacements, and sports injuries.",
      icon: "🦴",
    },
    {
      title: "Pediatrics",
      description: "Compassionate care for infants, children, and adolescents, including immunizations and growth tracking.",
      icon: "🧒",
    },
    {
      title: "Neurology",
      description: "Diagnosis and treatment for neurological disorders such as stroke, epilepsy, and Parkinson’s disease.",
      icon: "🧠",
    },
    {
      title: "Radiology & Imaging",
      description: "High-resolution MRI, CT scan, X-ray, and ultrasound services with expert interpretation.",
      icon: "🖼️",
    },
    {
      title: "Surgery",
      description: "Minimally invasive and open surgeries across specialties with modern operation theatres.",
      icon: "🔪",
    },
    {
      title: "Gynecology & Maternity",
      description: "Maternity care, childbirth, and women’s health services by experienced gynecologists.",
      icon: "🤰",
    },
  ]

  return (
    <div>
    <Header/>
    <Navbar/>
    <div className="container my-5">
      <h2 className="text-center mb-5 text-success">Our Medical Services</h2>
      <div className="row g-4">
        {services.map((service, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <div className="display-5 mb-3 text-primary">{service.icon}</div>
                <h5 className="card-title text-success">{service.title}</h5>
                <p className="card-text text-muted">{service.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <Footer/>
    </div>
  )
}
