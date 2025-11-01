import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function ManagePatient() {
    const [apidata, setapidata] = useState([]);
    useEffect(()=>{
        axios.get("http://localhost:5050/showpatient").then(res=>setapidata(res.data)).catch(err=>console.log(err))
    },[])
  return (
    <div>
      <div className='container-fluid'>
        <div className='row'>
            <div className='col-sm-3'></div>
            <div className='col-sm-6'>
                <h3 className='bg-primary text-light text-center p-3 my-2'>Patient Records</h3>
                <table className='table table-striped' border='1' cellPadding={2} cellSpacing={2}>
                    <tr>
                        <th>Name</th>
                        <th>Date Of Birth</th>
                        <th>Mobile No.</th>
                        <th>Gender</th>
                        <th>Age</th>
                        <th>Email Id</th>
                        <th>Disease</th>
                    </tr>
                    {
                        apidata.map((e,i)=>{
                            return <tr>
                                <td>{e.pname}</td>
                                <td>{e.pdob}</td>
                                <td>{e.pmobile}</td>
                                <td>{e.gender}</td>
                                <td>{e.page}</td>
                                <td>{e.pemail}</td>
                                <td>{e.pdis}</td>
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