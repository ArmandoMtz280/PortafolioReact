import Footer from "../Components/Footer/Footer";
import HeroGeneric from "../Components/HeroGeneric/HeroGeneric";
import Navbar from "../Components/Navbar/Navbar";

export default function About() {
    return (
        <div>
            <Navbar />
            <HeroGeneric heading="Sobre Mi" text="mas sobre mi"/> 
            <Footer />
        </div>
    )
}