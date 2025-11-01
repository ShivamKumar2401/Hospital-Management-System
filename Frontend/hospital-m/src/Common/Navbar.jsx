import React from 'react'
import { Link } from 'react-router-dom'
import '../Nav.css'
export default function Navbar() {
  return (
    <div>
  <div classname="container-fluid">
    <div classname="row">
      <div classname="col-sm-12">
        <nav className="navbar navbar-expand-lg px-5 bg-body-tertiary">
          <div className="container-fluid">
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/about" >About Us</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/addpatient" >Add Patient</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/contact" >Contact Us</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/service" >Services</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/admin/enquiry" >Enquiry</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/admin/patient" >Show Patients</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </div>
  </div>
</div>

  )
}
