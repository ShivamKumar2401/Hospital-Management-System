import React, { useState } from 'react'
import axios from 'axios'
export default function Enquiry() {
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [mobile,setMobile]=useState('');
  const [msg,setMsg]=useState('');
  const enqobj={position:'fixed',top:'250px',transform:'rotate(270deg)',left:'-19px',zIndex:'2'}
  const saveEnquiry=(e)=>{
    e.preventDefault();
    axios.post("http://localhost:5050/addenquiry",{name,email,mobile,msg}).then(res=>alert("Enquiry send Successfully")).catch(err=>alert("Sorry!Enquirynot added"+err))
  }
  return (
    <div>
  {/* Button trigger modal */}
  <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" style={enqobj}>
    Enquiry
  </button>
  {/* Modal */}
  <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h1 className="modal-title fs-5" id="exampleModalLabel">Enquiry</h1>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
        </div>
        <div className="modal-body">
          <form onSubmit={saveEnquiry}>
            <input type="text" placeholder='Enter Name' className='form-control' value={name} onChange={(e)=>setName(e.target.value)}/><br/>
            <input type="text" placeholder='Enter Email id' className='form-control' value={email} onChange={(e)=>setEmail(e.target.value)}/><br/>
            <input type="number" placeholder='Enter mobile no.' className='form-control' value={mobile} onChange={(e)=>setMobile(e.target.value)}/><br/>
            <textarea placeholder='Enter your enquiry here...' className='form-control' style={{resize: 'none'}} value={msg} onChange={(e)=>{setMsg(e.target.value)}}></textarea><br/>
            <input type='submit' value='Submit' className='btn btn-success'/>
          </form>
        </div>
        {/* <div className="modal-footer">
          <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          <button type="button" className="btn btn-primary">Save changes</button>
        </div> */}
      </div>
    </div>
  </div>
</div>

  )
}
