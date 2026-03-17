import React from "react";
import Card from "./Card";
import profile from "../assets/profile3.jpeg"
import profile1 from "../assets/profile1.jpeg"
import profile2 from "../assets/profile3.jpeg"
import profile3 from "../assets/profile1.jpeg"
import profile4 from "../assets/profile1.jpeg"
import profile5 from "../assets/profile3.jpeg"

 const CardList=()=>{
  return (
    <div className="card-container">
     <Card
     image={profile1}
     title={"Web Development"}
     description={"Learn HTML, CSS, JavaScript and React."}
     /> 
     <Card
     image={profile}
     title={"Cloud Computing"}
     description={"Deploy applications using cloud services."}
     /> 
     <Card
     image={profile3}
     title={"Mobile Development"}
     description={"Build Android and iOS apps using modern tools."}
     /> 
     <Card
     image={profile4}
     title={"UI/UX Design"}
     description={"Design beautiful and user-friendly interfaces."}
     /> 
     <Card
     image={profile5}
     title={"Backend Development"}
     description={"Learn Node.js, APIs and database management."}
     /> 
     <Card
     image={profile2}
     title={"Cyber Security"}
     description={"Learn how to protect systems and networks."}
     /> 

    </div>
  )
 };
 export default CardList;