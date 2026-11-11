import * as studentModel from '../models/studentModel.js';

export const fetchAllstudent = async() =>{
    const student = await studentModel.fetch();
    return student;
}

export const createstudent = async(student) =>{
    const studentId = await studentModel.insert(student);
    
    return studentId;
}

//update
export const updatestudent = async (student) =>{
    const updatedstudent = await studentModel.update(student);
    return updatedstudent;
}

//delete
export const deletestudent = async (id) =>{
    const deletestudent = await studentModel.remove(id);
    return deletestudent;
}