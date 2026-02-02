import useFetch from "../useFetch";
const BookByAuthorName =({author}) =>{
    const {data,loading,error} = useFetch(`https://book-management-kappa-olive.vercel.app/books/author/${author}`);
    console.log(data);
    
  if (error) return <p>{error}</p>;
    return data ? (<div>
        <h1>Books By Harper Lee</h1>
        <ul>
            {data.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
        </ul>
    </div>
    ): (loading && <p>Loading....</p>)
}
export default BookByAuthorName;