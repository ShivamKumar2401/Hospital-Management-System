import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function ManageEnquiry() {
    const [apidata, setapidata] = useState([]);
    useEffect(()=>{
        axios.get("http://localhost:5050/allenquiry").then(res=>setapidata(res.data)).catch(err=>console.log(err))
    },[])
  return (
    <div>
      <div className='container-fluid'>
        <div className='row'>
            <div className='col-sm-3'></div>
            <div className='col-sm-6'>
                <h3 className='bg-primary text-light text-center p-3 my-2'>Enquiry</h3>
                <table className='table table-striped' border='1' cellPadding={2} cellSpacing={2}>
                    <tr>
                        <th>Name</th>
                        <th>Email Id</th>
                        <th>Mobile No.</th>
                        <th>Message</th>
                    </tr>
                    {
                        apidata.map((e,i)=>{
                            return <tr>
                                <td>{e.name}</td>
                                <td>{e.email}</td>
                                <td>{e.mobile}</td>
                                <td>{e.msg}</td>
                            </tr>
                        })
                    }
                </table>
            </div>
            <div className='col-sm-3'></div>
        </div>
      </div>
    </div>
  )
}
