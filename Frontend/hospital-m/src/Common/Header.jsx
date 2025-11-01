import React from 'react'
import img from '../assets/logonew.png'
export default function Header() {
  return (
    <div>
      <div className='container-fluid'>
        <div className='row'>
            <div className='col-sm-1' style={{objectFit: "contain", alignContent: 'center'}}>
                <img src={img} alt='logo' height='90px' width='100%' />
            </div>
            <div className='col-sm-11 text-light p-2 mr-1' style={{backgroundColor: "#4f3b78"}}>
                <h1 className='text-center text-white p-2' >NEXCURE HOSPITAL</h1>
                <p className='text-light text-center'>Next Gen Care. Trusted Results</p>
            </div>
        </div>
      </div>
    </div>
  )
}
