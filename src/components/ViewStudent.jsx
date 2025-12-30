import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import './style.css'
import axiosInstance from '../utils/axiosInstance'
import { useNavigate } from 'react-router-dom'

export default function ViewStudent(){

    const {user} = useAuth()

    const [product,setProducts] = useState([])

    const navigate = useNavigate()

    const getUserStudents=async()=>{
        const res = await axiosInstance.get('/student/get-students')
        const resData = res.data
        if(resData.status){
            setProducts(resData.message)
        }
    }

    useEffect(()=>{
        getUserStudents()
    },[])

    const deleteUserStudents=async(id)=>{
        try{
            const res = await axiosInstance.delete(`/student/delete-student/${id}`)
            alert(res.data.message)
            if(res.data.status){
                getUserStudents()
            }
        }
        catch(err){
            console.log(err);
            alert('Product is not deleting')
        }
    }
    return(
        <>
            <div className="view-product-container">
                <h2>View Products</h2>
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Roll Numbet</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Year</th>
                            <th>Age</th>
                            <th>Marks</th>
                            <th>Update Action</th>
                            <th>Delete Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            product.length === 0 ?
                            <tr>
                                <td colSpan="10">No Student Details Available</td>
                            </tr>
                            :
                            product.map((p,index)=>{
                                return(
                                    <tr key={p._id}>
                                        <td>{index+1}</td>
                                        <td>{p.name}</td>
                                        <td>{p.rollno}</td>
                                        <td>{p.email}</td>
                                        <td>{p.department}</td>
                                        <td>{p.year}</td>
                                        <td>{p.age}</td>
                                        <td>{p.marks}</td>
                                        <td><button onClick={()=>navigate('/dashboard/add-student',{state:p})}>EDIT</button></td>
                                        <td><button onClick={()=>deleteUserStudents(p._id)}>DELETE</button></td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}