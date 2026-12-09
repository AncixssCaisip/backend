import * as bookModel from '../models/bookModel.js';

export const fetchAllBooks = async() =>{
    const books = await bookModel.fetch();
    return books;
}

const doesBookExist = async(book) =>{
    let existing;
    if(Object.hasOwn(book, "id")){
        existing = await bookModel.findBookById(book.id);
    }else{
        existing = await bookModel.findBookByNameAndAuthor(book.name, book.author);
    }

    if(existing.length > 0){
        return true;
    }

    return false;
}

export const createBook = async(book) =>{
    if(!book.name || !book.author){
        throw new Error('Name and Author is Required!', 400);
    }

    const existing = await doesBookExist(book);

    if(existing){
        throw new Error('Book already exists!, 400');
    }

    const bookId = await bookModel.insert(book);
    return bookId;
}

//update
export const updateBook = async (book) =>{
    if(!book.name || !book.author){
        throw new Error('Name and Author is Required!, 400');
    }

    const existing = await doesBookExist(book);

    if(!existing){
        throw new Error('Book does not exist!, 400');
    }

    const updatedBook = await bookModel.update(book);
    return updatedBook;
}

//delete
export const deleteBook = async (id) =>{
    const book = {id};

    const existing = await doesBookExist(book);

    if(!existing){
        throw new Error('Book does not exist!');
    }

    const deleteBook = await bookModel.remove(id);
    return deleteBook;
}