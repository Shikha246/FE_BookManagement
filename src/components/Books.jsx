import { useState } from 'react';
import useFetch from "../useFetch";

const Books = () =>{
    const {data,loading,error} =  useFetch("https://book-management-kappa-olive.vercel.app/books");
    const [successMessage,setSuccessMessage] =useState();
    console.log(data);
    if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const handleDelete = async (bookId) =>{
    try{
        const response = await fetch(`https://book-management-kappa-olive.vercel.app/books/${bookId}`,
          {method:"DELETE"},
        );
        if(!response.ok){
          throw "Failed to delete book";
        }
        const data = await response.json()
        if(data){
          setSuccessMessage("Book deleted Successfully");
          window.location.reload();
        }
    }catch(error){
      console.log(error);
    }
  }

    return(
        <div>
            <h1>All Books</h1>
            <ul>
                {data.map((book) => (
                    <li key={book._id}>{book.title} <button onClick={()=>handleDelete(book._id)}>Delete</button></li>
                ))}
            </ul>
            <p>{successMessage}</p>
        </div>
    );
};
export default Books;