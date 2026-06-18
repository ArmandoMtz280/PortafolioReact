import "./HeroPrincipal.css"
import Hero from "../../assets/Hero.jpg"
import { Link } from "react-router-dom"

export default function HeroImg() {

    return (

        <>
            <div className="hero">
                <div className="mask">
                    <img src={Hero} alt="hero" className="into-img"/>
                    <div className="content">
                        <p>Hola, Soy Armando</p>
                        <h1>Front end Developer</h1>
                        <div>
                            <Link to="/projects" className="btn">Projects</Link>
                            <Link to="/contact" className="btn">Contact</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )

}