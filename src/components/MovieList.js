import React from "react";
import MovieCard from "./MovieCard";
import AddMovie from "./AddMovie";

function MovieList({ movies, setMovies, text, rate }) {
  return (
    <div className="movies">
      <h1>Watch Movies</h1>

      <div className="add">
        <AddMovie movies={movies} setMovies={setMovies} />
      </div>

      <div className="movies-grid">
        {movies
          .filter((el) =>
            el.name.toLowerCase().includes(text.toLowerCase())
          )
          .filter((el) => el.rating >= rate)
          .map((el, index) => (
            <MovieCard key={index} movie={el} />
          ))}
      </div>
    </div>
  );
}

export default MovieList;