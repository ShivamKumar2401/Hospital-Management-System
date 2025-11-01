import React, { useState } from 'react'
import Header from './Common/Header'
import Navbar from './Common/Navbar'
import Footer from './Common/Footer'
import axios from 'axios'

export default function AddPatient() {

  const [pname, setpname] = useState('')
  const [pdob, setpdob] = useState('')
  const [gender, setGender] = useState('')
  const [page, setpage] = useState('')
  const [pmobile, setpmobile] = useState('')
  const [pemail, setpemail] = useState('')
  const [pdis, setpdis] = useState('')

  const PatientDetail = (e) => {
    e.preventDefault()

    axios.post("http://localhost:5050/addpatient", {
      pname,
      pemail,
      pmobile,
      page,
      pdis,
      pdob,
      gender
    })
    .then(res => alert("Details added Successfully"))
    .catch(err => alert("Sorry! Details not added. " + err))
  }

  return (
    <div>
      <Header />
      <Navbar />
      <div className='container-fluid my-4'>
        <div className='row'>
          <div className='col-sm-2'></div>
          <div className='col-sm-8'>
            <h2 className='text-center bg-success text-light p-3 rounded'>Add Patient</h2>

            <form className="mt-3 p-3 border rounded shadow-sm bg-light" onSubmit={PatientDetail}>

              {/* Name */}
              <div className="row mb-3 align-items-center">
                <label className="col-sm-3 col-form-label fw-bold">Name:</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    placeholder="Enter Patient Name"
                    className="form-control"
                    value={pname}
                    onChange={(e) => setpname(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Gender */}
              <div className="row mb-3 align-items-center">
                <label className="col-sm-3 col-form-label fw-bold">Gender:</label>
                <div className="col-sm-9">
                  <div className="d-flex gap-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gender"
                        id="male"
                        value="Male"
                        checked={gender === "Male"}
                        onChange={(e) => setGender(e.target.value)}
                      />
                      <label className="form-check-label" htmlFor="male">Male</label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gender"
                        id="female"
                        value="Female"
                        checked={gender === "Female"}
                        onChange={(e) => setGender(e.target.value)}
                      />
                      <label className="form-check-label" htmlFor="female">Female</label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Date of Birth */}
              <div className="row mb-3 align-items-center">
                <label className="col-sm-3 col-form-label fw-bold">Date of Birth:</label>
                <div className="col-sm-9">
                  <input
                    type="date"
                    className="form-control"
                    value={pdob}
                    onChange={(e) => setpdob(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Age */}
              <div className="row mb-3 align-items-center">
                <label className="col-sm-3 col-form-label fw-bold">Age:</label>
                <div className="col-sm-9">
                  <input
                    type="number"
                    placeholder="Enter Patient Age"
                    className="form-control"
                    value={page}
                    onChange={(e) => setpage(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div className="row mb-3 align-items-center">
                <label className="col-sm-3 col-form-label fw-bold">Mobile Number:</label>
                <div className="col-sm-9">
                  <input
                    type="number"
                    placeholder="Enter Mobile Number"
                    className="form-control"
                    value={pmobile}
                    onChange={(e) => setpmobile(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="row mb-3 align-items-center">
                <label className="col-sm-3 col-form-label fw-bold">Email:</label>
                <div className="col-sm-9">
                  <input
                    type="email"
                    placeholder="abc@gmail.com"
                    className="form-control"
                    value={pemail}
                    onChange={(e) => setpemail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Disease */}
              <div className="row mb-3 align-items-center">
                <label className="col-sm-3 col-form-label fw-bold">Disease:</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    placeholder="Enter Disease"
                    className="form-control"
                    value={pdis}
                    onChange={(e) => setpdis(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center mt-4">
                <input type="submit" value="Add Patient" className="btn btn-success px-5" />
              </div>
            </form>
          </div>
          <div className='col-sm-2'></div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
