import React from "react"
const Card=({image,title,description})=>{
return(
    <div className="card">
        <img className="card-image" src={image} alt="title" />
        <h2 className="card-title">{title}</h2>
        <p className="card-description">{description}</p>
        <button className="card-btn">Learn More</button>
    </div>
)
}
export default Card;