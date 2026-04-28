/*
Question 1 — Basic List Rendering
You have this array:
jsconst movies = ["Inception", "Interstellar", "The Dark Knight"];
Task: Create a React component called MovieList that renders these movies as an unordered list <ul>.
Requirements:

Use .map() to render the list
Add a proper key prop
Display each movie inside a <li> 
*/
function MovieList({ items }) {
    return (
        <ul>
            {items.map((item) => (
                <li key={item.id}>{item}</li>
            ))}
        </ul>
    );
}
export default MovieList;
