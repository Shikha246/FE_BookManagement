import "./App.css";
import AddBookForm from "./components/AddBookForm";
import BookByAuthorName from "./components/BookByAuthorName";
import BookByTitle from "./components/BookByTitle";
import Books from "./components/Books";
export default function App(){
    return(
        <main>
        <AddBookForm />
        <Books />
        <BookByTitle title="Shoe Dog" /> 
        <BookByAuthorName author="Harper Lee" />      
        </main>
    )
}