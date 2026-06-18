import { NavLink } from "react-router-dom"
import "./ProjectCard.css"
import pro1 from "../../assets/projects.jpg"

export default function ProjectCrad() {
 return (
         <div className="card-container">
             <h1 className="project-heading">Projects</h1>
             <div className="project-container">
                 <div className="project-card">
                     <img src={pro1} alt="project"/>
                     <h2 className="project-title">this is a title</h2>
                     <div className="project-details">
                         <p>this is a text</p>
                         <div className="projects-btns">
                             <NavLink to="#"  className="btn">Vista</NavLink>
                             <NavLink to="#"  className="btn">Codigo</NavLink>
                         </div>
                     </div>
                 </div>
             </div>
         </div>
    )

}

