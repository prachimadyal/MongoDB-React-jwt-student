import { useForm } from 'react-hook-form'
import './style.css'
import { useAuth } from '../auth/AuthContext'
import axiosInstance from '../utils/axiosInstance'
import { useLocation } from 'react-router-dom'

export default function AddStudent(){
    
    const {register,handleSubmit} = useForm()
    const {user} = useAuth()
    const location = useLocation()
    const editProduct = location.state

    const onAddStudent = async (data) => {
        try {
            let res

            if (editProduct) {
                res = await axiosInstance.put(
                    `/student/update-student/${editProduct._id}`,
                    {
                        name: data.name,
                        rollno: data.rollno,
                        email: data.email,
                        department: data.department,
                        year: data.year,
                        age: data.age,
                        marks: data.marks
                    }
                )
            } else {
                res = await axiosInstance.post('/student/add-student', {
                    name: data.name,
                    rollno: data.rollno,
                    email: data.email,
                    department: data.department,
                    year: data.year,
                    age: data.age,
                    marks: data.marks
                })
            }

            alert(res.data.message)
        } catch (err) {
            console.error(err.response?.data || err.message)
            alert(err.response?.data?.message || "Operation Failed !!")
        }
    }

    return(
        <>
            <div className="add-product-container">
                <h2>{editProduct ? "Update Student Details" : "Add Student Details"}</h2>
                <form autoComplete='off' onSubmit={handleSubmit(onAddStudent)}>
                    <div className="input-field">
                        <label>Student Name</label>
                        <input type='text' 
                        defaultValue={editProduct ? editProduct.name : ""}
                        {...register('name')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Roll Number</label>
                        <input type='text' 
                        defaultValue={editProduct ? editProduct.rollno : ""}
                        {...register('rollno')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Email ID</label>
                        <input type='email' 
                        defaultValue={editProduct ? editProduct.email : ""}
                        {...register('email')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Department</label>
                        <input type='text' 
                        defaultValue={editProduct ? editProduct.department : ""}
                        {...register('department')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Year</label>
                        <input type='text' 
                        defaultValue={editProduct ? editProduct.year : ""}
                        {...register('year')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Age</label>
                        <input type='number' 
                        defaultValue={editProduct ? editProduct.age : ""}
                        {...register('age')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Marks</label>
                        <input type='number' 
                        defaultValue={editProduct ? editProduct.marks : ""}
                        {...register('marks')} 
                        required/>
                    </div>
                    
                    <button type='submit'>{editProduct ? "Update Student" : "Add Student"}</button>
                </form>
            </div>
        </>
    )
}