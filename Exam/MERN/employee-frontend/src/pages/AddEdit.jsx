import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { addEmployeeAPI, getSingleEmployeeAPI, updateEmployeeAPI } from '../services/allAPI'

const AddEdit = () => {
    const [empDetails, setEmpDetails] = useState({ empName: "", email: "", department: "", salary: "", joinDate: "" })
    console.log(empDetails)
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        if (id) {
            viewSingleUser()
        }

    }, [id])

    const handleReset = () => {
        setEmpDetails({ empName: "", email: "", department: "", salary: "", joinDate: "" })
    }



    const handleAddEmployee = async () => {
        const { empName, email, department, salary, joinDate } = empDetails
        if (!empName || !email || !department || !salary || !joinDate) {
            alert("Please fill the form completely")
        }

        else {
            try {

                const result = await addEmployeeAPI(empDetails)
                if (result.status == 200) {
                    alert("Employee added successfully!")

                    setEmpDetails({ empName: "", email: "", department: "", salary: "", joinDate: "" })
                    navigate('/')
                }
                else {
                    alert("Something went wrong")
                }

            }
            catch (err) {
                console.log(err)
            }

        }
    }

    const handleUpdateEmployee = async () => {
        const { empName, email, department, salary, joinDate } = empDetails
        if (!empName || !email || !department || !salary || !joinDate) {
            alert("Please fill the form completely")
        }

        else {
            try {

                const result = await updateEmployeeAPI(id,empDetails)
                if (result.status == 200) {
                    alert("Employee updated successfully!")

                    setEmpDetails({ empName: "", email: "", department: "", salary: "", joinDate: "" })
                    navigate('/')
                }
                else {
                    alert("Something went wrong")
                }

            }
            catch (err) {
                console.log(err)
            }

        }
    }

    const viewSingleUser = async () => {
        const result = await getSingleEmployeeAPI(id)
        if (result.status == 200) {
            setEmpDetails(result.data)
        }
    }

    return (

        <>

            <div className='container my-5'>
                <div className="row py-5">
                    <div className="col-md-4"></div>
                    <div className="col-md-4">
                        <h2 className='text-center mb-5'>Add an Employee</h2>
                        <input value={empDetails.empName} onChange={(e) => setEmpDetails({ ...empDetails, empName: e.target.value })} type="text" className='form-control' placeholder='Name' />
                        <input value={empDetails.email} onChange={(e) => setEmpDetails({ ...empDetails, email: e.target.value })} type="email" className='form-control my-2' placeholder='Email' />
                        <input value={empDetails.department} onChange={(e) => setEmpDetails({ ...empDetails, department: e.target.value })} type="text" className='form-control' placeholder='Department' />
                        <input value={empDetails.salary} onChange={(e) => setEmpDetails({ ...empDetails, salary: e.target.value })} type="text" className='form-control my-2' placeholder='Salary' />
                        <input value={empDetails.joinDate} onChange={(e) => setEmpDetails({ ...empDetails, joinDate: e.target.value })} type="text" className='form-control' placeholder='Join Date' />
                        <div className='d-flex justify-content-between my-3'>
                            <button onClick={handleReset} className='btn btn-warning'>RESET</button>
                            {id ?

                                <button onClick={handleUpdateEmployee} className='btn btn-primary'>UPDATE</button>
                                :
                                <button onClick={handleAddEmployee} className='btn btn-primary'>ADD</button>

                            }
                        </div>
                    </div>


                    <div className="col-md-4"></div>
                </div>

            </div>

        </>
    )
}

export default AddEdit