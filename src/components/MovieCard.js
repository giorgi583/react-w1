import React from "react";


 const MovieCard = ({title,year,description}) => {

    return (
        <div className="card">
        <h2>ფილმის სახელი: {title}</h2>
        <h4>გამოსვლის წელი: {year}</h4>
        <p>მოკლე აღწერა: {description}</p>
        </div>
    )
}
export default MovieCard