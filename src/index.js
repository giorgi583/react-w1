import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import MovieCard from "./components/MovieCard";
const App = () => {
  const movies = [
    { title: "Inception", year: 2010, description: "A mind-bending thriller." },
    { title: "The Lion King", year: 1994, description: "A Disney classic." },
    { title: "Interstellar", year: 2014, description: "" },
  ];

  return (
    <>
      {movies.map((movie) => (
        <MovieCard
          title={movie.title}
          year={movie.year}
          description={
            movie.description ? movie.description : "filmis agwera carielia"
          }
        />
      ))}
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
