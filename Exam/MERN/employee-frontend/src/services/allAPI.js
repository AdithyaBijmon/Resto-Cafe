import commonAPI from './commonAPI'
import SERVERURL from './serverURL'

export const getAllEmployeesAPI = async ()=>{
    return await commonAPI("GET",`${SERVERURL}/all-employees`,{})
}

export const getSingleEmployeeAPI = async (id)=>{
    return await commonAPI("GET",`${SERVERURL}/employee/${id}/view`,{})
}

export const addEmployeeAPI = async (reqBody)=>{
    return await commonAPI("POST",`${SERVERURL}/add-employee`,reqBody)
}

export const updateEmployeeAPI = async (id,reqBody)=>{
    return await commonAPI("PUT",`${SERVERURL}/employee/${id}/update`,reqBody)
}

export const deleteEmployeeAPI = async (id)=>{
    return await commonAPI("DELETE",`${SERVERURL}/employee/${id}/delete`,{})
}


