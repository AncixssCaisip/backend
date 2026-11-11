import * as studentService from '../services/studentService.js';

export const fetchAllstudent = async (req, res) =>{
    const student = await studentService.fetchAllstudent();
    res.status(200).json(student);
}

export const createstudent = async (req, res) =>{
    console.log(req);
    const {name, author} = req.body;
    const student = {name, author};

    try{
        const studentId = await studentService.createstudent(student);
        res.status(200).json({
            success: true,
            message: studentId
        });
    }catch(e){
        console.log(e);
        res.status(500).json({
            error: "Internal  Server  Error"
        });
    }
}

export const editstudent = async (req, res) =>{
    const {name, author} = req.body;
    const {id} = req.params;
    const student = {id: parseInt(id), name, author};

    try{
        const updatestudent = await studentService.updatestudent(student);
        res.status(200).json({
            success: true,
            message: updatestudent
        });
    }catch(e){
        console.log(e);
        res.status(500).json({
            error: "Internal Service Error"
        });
    }
}

//delete
export const deletestudent = async (req, res) =>{
    const {id} = req.params;

    try{
        const deletestudent = await studentService.deletestudent(paraInt(id));
        res.status(200).json({
            success: true,
            message: deletestudent
        });
    }catch(e){
        console.log(e);
        res.status(500).json({
            error: "Internal Service Error"
        });
    }
}