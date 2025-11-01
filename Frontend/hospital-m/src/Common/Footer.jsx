import React from 'react'

export default function Footer() {
  return (
    <div>
      <div className='container-fluid bg-dark text-light py-4'>
        <div className='row'>
          <div className='col-sm-4'>
            <h5 className='mb-4'>Super Specialities</h5>
            <ul className="list">
              <li>Cardiology</li>
              <li>Neurosurgery</li>
              <li>Gastroenterology</li>
              <li>Nephrology</li>
              <li>Oncology</li>
              <li>Burns & Plastic Surgery</li>
            </ul>
          </div>
          <div className='col-sm-4'>
            <h5 className='mb-4'> Specialities</h5>
            <ul className="list text-left">
              <li>Laparoscopy & General Surgery</li>
              <li>General Medicine</li>
              <li>ENT</li>
              <li>Ophthalmology</li>
              <li>Dental</li>
              <li>Radiology</li>
            </ul>
          </div>
          <div className='col-sm-4'>
            <h5 className='mb-4'>Get In Touch</h5>
            <p>Medspire Multi Speciality Hospital<br/>
            R-10 / 60, A-2, B.L.W. ROAD, KAKARMATTA, VARANASI 221004, UTTAR PRADESH, INDIA<br/>
            Contact Us: +91-8844448844<br/>
            Email: nexcure28@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}
