import * as userModel from '../models/userModel.js';
import validationError from '../utils/validationError.js';
import  validator from "validator";
import bcrypt from 'bcrypt';

const doesUserExist = async (email) =>{
    const existing = await userModel.finduserByEmail(email);

    if(existing.length > 0){
        return {result: true, user: existing[0]};
    }

    return {result: false, user: undefined};
}

export const createAccount = async (user) => {
     if(!user.name || !user.email || !user.password){
        throw new validationError('Name, email and password is Required!', 400);
    }

    if(!validator.isEmail(user.email)){
        throw new validationError('Improper email format.', 400);
    }

    if(!validator.isStrongPassword(user.password)){
        throw new validationError('Password is not strong enough.', 400);
    }

    const existing = await doesUserExist(user.email);

    if(existing.result){
        throw new validationError('An account with that email already exists.', 400);
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(user.password, salt);

    const result = await userModel.insert(user.name, user.email, hashedPassword);

    if(!result || result <= 0){
        throw new Error('Unable to create an account. Please try again later.');
    }

    return 'Account created successfully.';
}

export const login = async (user) => {
    if(!user.email || !user.password){
        throw new validationError('Email and password is Required!', 400);
    }

    const existing = await doesUserExist(user.email);

    if(!existing.result){
        throw new validationError('An account with that email does not exists.', 400);
    }

    const isCorrectPassword = await bcrypt.compare(user.password, existing.user.password);

    if(!isCorrectPassword){
        throw new Error('Incorrect password.');
    }

    return 'Login successful.';
}