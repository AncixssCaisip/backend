import * as userModel from '../models/userModel.js';
import validationError from '../utils/validationError.js';
import  validator from "validator";

const doesUserExist = async (email) =>{
    const existing = await userModel.finduserByEmail(email);

    if(existing.length > 0){
        return true;
    }

    return false;
}

export const createAccount = async (user) => {
     if(!user.name || !user.email || user.password){
        throw new validationError('Name, email and password is Required!', 400);
    }

    if(!validator.isEmail(user.email)){
        throw new validationError('Improper email format.', 400);
    }

    if(!validator.isStrongPassword(user.password)){
        throw new validationError('Password is not strong enough.', 400);
    }

    const existing = await doesUserExist(user.email);

    if(existing){
        throw new validationError('An account with that email already exists.', 400);
    }
}

export const login = async () => {

}