import MovieList from "./listRendering";
function App() {
    const movies = ["Inception", "Interstellar", "The Dark Knight"];
    return (
        <>
            <MovieList items={movies} />
        </>
    );
}

export default App;
