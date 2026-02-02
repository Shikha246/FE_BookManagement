import React,{useState} from "react";
const AddBookForm = () =>{
const [formData,setFormData] = useState({
     title:"",
     author:"",
     publishedYear:"", 
    genre:"",
    language:"",
    country:"",
    rating:"",
    summary:"",
    coverImageUrl:"",
});
const handleChange = (e) => {
    const {name,value} = e.target;
    setFormData((prevState) => ({
        // Copies all existing values in formData

// So only one field updates, others stay the same
        ...prevState,
        // Dynamic property update
    [name]:
    name === "publishedYear" || name === "rating" ? parseInt(value):value,
//     This is a ternary operator:

// If the input is releaseYear or rating
// → convert the value from string to number

// Otherwise
// → keep it as a string

    }) );

};
const handleSubmit = async (event) =>{
    // This function runs when the form is submitted

// async is used because we’re making an API call using fetch
    event.preventDefault();
    // Prevent page refresh
    try{
        const response = await fetch("https://book-management-kappa-olive.vercel.app/books",
            // Send data to backend (POST request)
            {
                method:"POST",
                // POST means: send new data to the server
                headers:{
                    "Content-Type": "application/json"
                },
                // Tells the server:
// 👉 “I’m sending JSON data”
                body:JSON.stringify(formData)
                // Converts your formData object into JSON
            }
        );

        if(!response.ok){
            // response.ok is false for status codes like 400, 404, 500
            throw "Failed to add Book"
        }
        const data = await response.json()
        // Converts backend JSON response into a JS object
        console.log("Added Book",data)
    }catch(error){
        console.log(error);
    }
}

return(
    <div>
    <h2>Add New Movie</h2>
    <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <br />
        <input type="text" name="title" value={formData.title} onChange={handleChange}  />
        <br />
        <br />
        <label>Author:</label>
        <br />
        <input type="text" name="author" value={formData.author} onChange={handleChange}  />
        <br />
        <br />
        <label>Published Year:</label>
        <br />
        <input type="number" name="publishedYear" value={formData.publishedYear} onChange={handleChange}  />
        <br />
        <br />
        <label>Genre:</label>
        <br />
        <input type="text" name="genre" value={formData.genre} onChange={handleChange}  />
        <br />
        <br />
        <label>Language:</label>
        <br />
        <input type="text" name="language" value={formData.language} onChange={handleChange}  />
        <br />
        <br />
        <label>Country:</label>
        <br />
        <input type="text" name="country" value={formData.country} onChange={handleChange}  />
        <br />
        <br />
        <label>Rating:</label>
        <br />
        <input type="number" name="rating" value={formData.rating} onChange={handleChange}  />
        <br />
        <br />
        <label>Summary:</label>
        <br />
        <input type="text" name="summary" value={formData.summary} onChange={handleChange}  />
        <br />
        <br />
        <label>cover Image Url:</label>
        <br />
        <input type="text" name="coverImageUrl" value={formData.coverImageUrl} onChange={handleChange}  />
        <br />
        <br />
        <button type="submit">Add Book</button>
    </form>
    </div>
)

}
export default AddBookForm;