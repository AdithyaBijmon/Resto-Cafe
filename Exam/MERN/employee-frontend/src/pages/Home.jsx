import React, { useEffect, useState } from 'react'
import { deleteEmployeeAPI, getAllEmployeesAPI } from '../services/allAPI'
import AddEdit from './AddEdit'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Home = () => {
    const [empDetails, setEmpDetails] = useState([])
    const {id} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        getAllEmployeeDetails()
    }, [empDetails])


    const getAllEmployeeDetails = async () => {
        const result = await getAllEmployeesAPI()
        if (result.status == 200) {
            setEmpDetails(result.data)
        }
    }

    const handleDelete = async (id) => {
        const result = await deleteEmployeeAPI(id)
        if (result.status == 200) {
            alert("Employee Deleted successfully!")
        }
    }

     const updateEmployee = async (id) => {
        navigate(`/${id}/edit`)
    }


    
    return (
        <>
            <div className="container my-5 ">
                <Link to='/add'> <button className='btn btn-success'><i className="fa-solid fa-plus"></i>Add</button></Link>

                <table className='table stripped'>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Join Date</th>
                            <th>...</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            empDetails.length > 0 ?
                                empDetails?.map((emp, index) => (
                                    <tr key={emp?._id}>
                                        <td>{index + 1}</td>
                                        <td>{emp?.empName}</td>
                                        <td>{emp?.email}</td>
                                        <td>{emp?.department}</td>
                                        <td>{emp?.salary}</td>
                                        <td>{emp?.joinDate}</td>
                                        <td className='d-flex justify-content-between'>
                                            <button onClick={()=>updateEmployee(emp?._id)}   className='btn btn-warning'>Edit</button>
                                            <button onClick={()=>handleDelete(emp?._id)} className='btn btn-danger'>Delete</button>
                                        </td>
                                    </tr>
                                )



                                ) :
                                <p>No employees...</p>
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Home