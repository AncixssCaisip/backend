import * as studentController from '../controllers/studentController.js';
import express from "express";

const studentRoute = express.Router();

studentRoute.get('/', studentController.fetchAllstudent);
studentRoute.post('/', studentController.createstudent);
studentRoute.put('/:id', studentController.editstudent);
studentRoute.delete('/:id', studentController.deletestudent);

export default studentRoute;